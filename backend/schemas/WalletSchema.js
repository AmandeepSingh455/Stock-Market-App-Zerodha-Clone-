const { Schema } = require("mongoose");

const WalletSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true,
      index: true,
    },
    balance: {
      type: Number,
      required: true,
      default: 100000,
      min: 0,
    },
    openingBalance: {
      type: Number,
      required: true,
      default: 100000,
      min: 0,
    },
    totalDeposited: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    usedMargin: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
    collection: "wallets",
  }
);

module.exports = { WalletSchema };
