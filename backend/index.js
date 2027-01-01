require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingModel } = require("./model/HoldingModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");
const { WalletModel } = require("./model/WalletModel");
const { TransactionModel } = require("./model/TransactionModel");
const { requireAuth, verifyCsrf } = require("./middleware/authMiddleware");
const authRoutes = require("./routes/authRoutes");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;
const isDemoMode = process.env.DEMO_MODE === "true";
const dbName =
  process.env.MONGO_DB_NAME || (isDemoMode ? "zerodha_demo" : "zerodha");

const STARTING_VIRTUAL_BALANCE = 100000;
const MAX_SINGLE_DEPOSIT = 1000000;

const allowedOrigins = Array.from(
  new Set(
    [
      process.env.FRONTEND_URL || "http://localhost:5174",
      process.env.DASHBOARD_URL || "http://localhost:5173",
      ...(process.env.ALLOWED_ORIGINS || "").split(","),
    ]
      .map((origin) => origin.trim())
      .filter(Boolean)
  )
);

const app = express();

app.set("trust proxy", 1);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

let cachedConnection = null;

async function connectDB() {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection;
  }

  if (!uri) {
    throw new Error("MONGO_URL environment variable is not configured");
  }

  cachedConnection = await mongoose.connect(uri, { dbName });
  HoldingModel.useConnection(mongoose.connection);
  PositionsModel.useConnection(mongoose.connection);
  OrdersModel.useConnection(mongoose.connection);
  UserModel.useConnection(mongoose.connection);
  WalletModel.useConnection(mongoose.connection);
  TransactionModel.useConnection(mongoose.connection);

  await UserModel.createIndexes();
  await WalletModel.createIndexes();
  return cachedConnection;
}

const getOrCreateWallet = async (userId) => {
  let wallet = await WalletModel.findOne({ userId });
  if (!wallet) {
    wallet = await WalletModel.findOneAndUpdate(
      { userId },
      {
        $setOnInsert: {
          userId,
          balance: STARTING_VIRTUAL_BALANCE,
          openingBalance: STARTING_VIRTUAL_BALANCE,
          totalDeposited: 0,
          usedMargin: 0,
        },
      },
      { new: true, upsert: true }
    );
  }
  return wallet;
};

app.use(async (req, res, next) => {
  try {
    await connectDB();
    return next();
  } catch (err) {
    console.error("Database connection error:", err.message);
    return res.status(500).json({ message: "Database connection failed" });
  }
});

app.get("/api/health", (req, res) => {
  return res.json({
    status: "ok",
    paperTrading: true,
    demoMode: isDemoMode,
    databaseConnected: mongoose.connection.readyState === 1,
  });
});

app.use("/api/auth", authRoutes);

const getAllHoldings = async (req, res) => {
  try {
    const allHoldings = await HoldingModel.find({});
    res.json(allHoldings);
  } catch (err) {
    console.error("Error fetching holdings:", err);
    res.status(500).json({ message: "Failed to fetch holdings" });
  }
};

const getAllPositions = async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    console.error("Error fetching positions:", err);
    res.status(500).json({ message: "Failed to fetch positions" });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({}).sort({ _id: -1 });
    res.json(allOrders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

const getWallet = async (req, res) => {
  try {
    const wallet = await getOrCreateWallet(req.user._id);
    return res.json({
      balance: Number(wallet.balance.toFixed(2)),
      openingBalance: Number(wallet.openingBalance.toFixed(2)),
      totalDeposited: Number(wallet.totalDeposited.toFixed(2)),
      usedMargin: Number(wallet.usedMargin.toFixed(2)),
    });
  } catch (err) {
    console.error("Error fetching wallet:", err);
    return res.status(500).json({ message: "Failed to fetch virtual wallet" });
  }
};

const depositFunds = async (req, res) => {
  try {
    const amount = Number(req.body?.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return res
        .status(400)
        .json({ message: "Deposit amount must be a positive number" });
    }

    if (amount > MAX_SINGLE_DEPOSIT) {
      return res.status(400).json({
        message: `Maximum single virtual deposit is ₹${MAX_SINGLE_DEPOSIT.toLocaleString("en-IN")}`,
      });
    }

    const roundedAmount = Number(amount.toFixed(2));
    await getOrCreateWallet(req.user._id);

    const updatedWallet = await WalletModel.findOneAndUpdate(
      { userId: req.user._id },
      {
        $inc: {
          balance: roundedAmount,
          totalDeposited: roundedAmount,
        },
      },
      { new: true }
    );

    const transaction = await new TransactionModel({
      userId: req.user._id,
      type: "DEPOSIT",
      amount: roundedAmount,
      balanceAfter: Number(updatedWallet.balance.toFixed(2)),
      note: "Virtual demo funds added",
    }).save();

    return res.status(201).json({
      message: `₹${roundedAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })} virtual funds added to your wallet`,
      wallet: {
        balance: Number(updatedWallet.balance.toFixed(2)),
        openingBalance: Number(updatedWallet.openingBalance.toFixed(2)),
        totalDeposited: Number(updatedWallet.totalDeposited.toFixed(2)),
        usedMargin: Number(updatedWallet.usedMargin.toFixed(2)),
      },
      transaction,
    });
  } catch (err) {
    console.error("Error depositing virtual funds:", err);
    return res.status(500).json({ message: "Failed to add virtual funds" });
  }
};

const getTransactions = async (req, res) => {
  try {
    const transactions = await TransactionModel.find({
      userId: req.user._id,
    }).sort({ _id: -1 });
    return res.json(transactions);
  } catch (err) {
    console.error("Error fetching transactions:", err);
    return res
      .status(500)
      .json({ message: "Failed to fetch transaction history" });
  }
};

const createNewOrder = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const name =
      typeof req.body.name === "string"
        ? req.body.name.trim().toUpperCase()
        : "";
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const mode =
      typeof req.body.mode === "string"
        ? req.body.mode.trim().toUpperCase()
        : "";

    if (!name) {
      return res.status(400).json({ message: "Instrument name is required" });
    }

    if (!Number.isInteger(qty) || qty <= 0) {
      return res
        .status(400)
        .json({ message: "Quantity must be a positive whole number" });
    }

    if (!Number.isFinite(price) || price <= 0) {
      return res
        .status(400)
        .json({ message: "Price must be a positive number" });
    }

    if (mode !== "BUY" && mode !== "SELL") {
      return res.status(400).json({ message: "Mode must be BUY or SELL" });
    }

    const roundedPrice = Number(price.toFixed(2));
    const orderValue = Number((qty * roundedPrice).toFixed(2));
    const currentWallet = await getOrCreateWallet(req.user._id);

    let updatedHolding = null;
    let updatedWallet = null;

    if (mode === "BUY") {
      updatedWallet = await WalletModel.findOneAndUpdate(
        { userId: req.user._id, balance: { $gte: orderValue } },
        { $inc: { balance: -orderValue, usedMargin: orderValue } },
        { new: true }
      );

      if (!updatedWallet) {
        return res.status(400).json({
          message: `Insufficient virtual balance. Required: ₹${orderValue.toFixed(2)}, Available: ₹${currentWallet.balance.toFixed(2)}`,
        });
      }

      const existingHolding = await HoldingModel.findOne({ name });

      if (existingHolding) {
        const totalQty = existingHolding.qty + qty;
        const newAvg =
          (existingHolding.avg * existingHolding.qty + roundedPrice * qty) /
          totalQty;
        const netPercent = ((existingHolding.price - newAvg) / newAvg) * 100;

        existingHolding.qty = totalQty;
        existingHolding.avg = Number(newAvg.toFixed(2));
        existingHolding.net = `${netPercent >= 0 ? "+" : ""}${netPercent.toFixed(2)}%`;
        updatedHolding = await existingHolding.save();
      } else {
        const newHolding = new HoldingModel({
          name,
          qty,
          avg: roundedPrice,
          price: roundedPrice,
          net: "+0.00%",
          day: "+0.00%",
        });
        updatedHolding = await newHolding.save();
      }
    } else {
      const existingHolding = await HoldingModel.findOne({ name });

      if (!existingHolding) {
        return res
          .status(400)
          .json({ message: `No holdings found for ${name}` });
      }

      if (qty > existingHolding.qty) {
        return res.status(400).json({
          message: `Insufficient quantity for ${name}. Available: ${existingHolding.qty}`,
        });
      }

      if (qty === existingHolding.qty) {
        const deleted = await HoldingModel.findOneAndDelete({
          _id: existingHolding._id,
          qty: qty,
        });
        if (!deleted) {
          return res.status(409).json({
            message: `Holdings changed for ${name}. Please try again.`,
          });
        }
        updatedHolding = null;
      } else {
        updatedHolding = await HoldingModel.findOneAndUpdate(
          { _id: existingHolding._id, qty: { $gte: qty } },
          { $inc: { qty: -qty } },
          { new: true }
        );
        if (!updatedHolding) {
          return res.status(409).json({
            message: `Insufficient quantity for ${name}. Please try again.`,
          });
        }
      }

      const marginRelease = Math.min(currentWallet.usedMargin, orderValue);
      updatedWallet = await WalletModel.findOneAndUpdate(
        { userId: req.user._id },
        {
          $inc: {
            balance: orderValue,
            usedMargin: -marginRelease,
          },
        },
        { new: true }
      );
    }

    const savedOrder = await new OrdersModel({
      name,
      qty,
      price: roundedPrice,
      mode,
    }).save();

    const transaction = await new TransactionModel({
      userId: req.user._id,
      type: mode,
      name,
      qty,
      price: roundedPrice,
      amount: orderValue,
      balanceAfter: Number(updatedWallet.balance.toFixed(2)),
      note:
        mode === "BUY"
          ? `Bought ${qty} ${name} @ ₹${roundedPrice.toFixed(2)}`
          : `Sold ${qty} ${name} @ ₹${roundedPrice.toFixed(2)}`,
    }).save();

    return res.status(201).json({
      message: `${mode} order for ${qty} ${name} @ ₹${roundedPrice.toFixed(2)} completed successfully`,
      order: savedOrder,
      holding: updatedHolding,
      wallet: {
        balance: Number(updatedWallet.balance.toFixed(2)),
        openingBalance: Number(updatedWallet.openingBalance.toFixed(2)),
        totalDeposited: Number(updatedWallet.totalDeposited.toFixed(2)),
        usedMargin: Number(updatedWallet.usedMargin.toFixed(2)),
      },
      transaction,
    });
  } catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({ message: "Failed to place order" });
  }
};

// Local & Vercel single-origin routes
app.get("/allHoldings", requireAuth, getAllHoldings);
app.get("/api/allHoldings", requireAuth, getAllHoldings);

app.get("/allPositions", requireAuth, getAllPositions);
app.get("/api/allPositions", requireAuth, getAllPositions);

app.get("/allOrders", requireAuth, getAllOrders);
app.get("/api/allOrders", requireAuth, getAllOrders);

app.get("/wallet", requireAuth, getWallet);
app.get("/api/wallet", requireAuth, getWallet);

app.post("/wallet/deposit", requireAuth, verifyCsrf, depositFunds);
app.post("/api/wallet/deposit", requireAuth, verifyCsrf, depositFunds);

app.get("/transactions", requireAuth, getTransactions);
app.get("/api/transactions", requireAuth, getTransactions);

app.post("/newOrder", requireAuth, verifyCsrf, createNewOrder);
app.post("/api/newOrder", requireAuth, verifyCsrf, createNewOrder);

if (require.main === module) {
  connectDB()
    .then(() => {
      console.log(`DB started (${dbName})!`);
      app.listen(PORT, () => {
        console.log(`App started on port ${PORT}!`);
      });
    })
    .catch((err) => {
      console.log(err.message);
    });
}

module.exports = app;
