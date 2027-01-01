const { Schema } = require("mongoose");

const TransactionSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["DEPOSIT", "BUY", "SELL"],
      required: true,
    },
    name: {
      type: String,
      default: "",
    },
    qty: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      default: 0,
    },
    amount: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    note: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "transactions",
  }
);

module.exports = { TransactionSchema };
