require("dotenv").config();

const mongoose = require("mongoose");
const { HoldingModel } = require("./model/HoldingModel");
const { PositionsModel } = require("./model/PositionsModel");

const defaultHoldings = [
  { name: "BHARTIARTL", qty: 2, avg: 538.05, price: 541.15, net: "+0.58%", day: "+2.99%" },
  { name: "HDFCBANK", qty: 2, avg: 1383.4, price: 1522.35, net: "+10.04%", day: "+0.11%" },
  { name: "HINDUNILVR", qty: 1, avg: 2335.85, price: 2417.4, net: "+3.49%", day: "+0.21%" },
  { name: "INFY", qty: 1, avg: 1350.5, price: 1555.45, net: "+15.18%", day: "-1.60%" },
  { name: "ITC", qty: 5, avg: 202.0, price: 207.9, net: "+2.92%", day: "+0.80%" },
  { name: "KPITTECH", qty: 5, avg: 250.3, price: 266.45, net: "+6.45%", day: "+3.54%" },
  { name: "M&M", qty: 2, avg: 809.9, price: 779.8, net: "-3.72%", day: "-0.01%" },
  { name: "RELIANCE", qty: 1, avg: 2193.7, price: 2112.4, net: "-3.71%", day: "+1.44%" },
  { name: "SBIN", qty: 4, avg: 324.35, price: 430.2, net: "+32.63%", day: "-0.34%" },
  { name: "SGBMAY29", qty: 2, avg: 4727.0, price: 4719.0, net: "-0.17%", day: "+0.15%" },
  { name: "TATAPOWER", qty: 5, avg: 104.2, price: 124.15, net: "+19.15%", day: "-0.24%" },
  { name: "TCS", qty: 1, avg: 3041.7, price: 3194.8, net: "+5.03%", day: "-0.25%" },
  { name: "WIPRO", qty: 4, avg: 489.3, price: 577.75, net: "+18.08%", day: "+0.32%" },
];

const defaultPositions = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];

async function seedDemoData() {
  const uri = process.env.MONGO_URL;
  const dbName = process.env.TARGET_DB_NAME || process.env.MONGO_DB_NAME || "zerodha_demo";

  if (!uri) {
    throw new Error("MONGO_URL environment variable is not configured");
  }

  await mongoose.connect(uri, { dbName });
  HoldingModel.useConnection(mongoose.connection);
  PositionsModel.useConnection(mongoose.connection);

  let holdingsInserted = 0;
  for (const item of defaultHoldings) {
    const res = await HoldingModel.updateOne(
      { name: item.name },
      { $setOnInsert: item },
      { upsert: true }
    );
    if (res.upsertedCount > 0) holdingsInserted++;
  }

  let positionsInserted = 0;
  for (const item of defaultPositions) {
    const res = await PositionsModel.updateOne(
      { name: item.name, product: item.product },
      { $setOnInsert: item },
      { upsert: true }
    );
    if (res.upsertedCount > 0) positionsInserted++;
  }

  const [totalHoldings, totalPositions] = await Promise.all([
    HoldingModel.countDocuments({}),
    PositionsModel.countDocuments({}),
  ]);

  console.log(
    `Seeded ${dbName}: inserted ${holdingsInserted} holdings (total: ${totalHoldings}), ${positionsInserted} positions (total: ${totalPositions})`
  );

  await mongoose.disconnect();
}

seedDemoData().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
