import React, { useState, useEffect, useContext } from "react";

import api from "../api";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const [walletBalance, setWalletBalance] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api
      .get("/api/wallet")
      .then((res) => {
        setWalletBalance(res.data.balance);
      })
      .catch((err) => {
        console.error("Failed to fetch wallet balance:", err);
      });
  }, []);

  const qtyNum = Number(stockQuantity);
  const priceNum = Number(stockPrice);
  const marginRequired =
    Number.isFinite(qtyNum) && Number.isFinite(priceNum)
      ? Math.max(0, qtyNum) * Math.max(0, priceNum)
      : 0;

  const handleBuyClick = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!Number.isInteger(qtyNum) || qtyNum <= 0) {
      setErrorMessage("Quantity must be a positive whole number.");
      return;
    }

    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setErrorMessage("Price must be greater than 0.");
      return;
    }

    if (walletBalance !== null && marginRequired > walletBalance) {
      setErrorMessage(
        `Insufficient virtual balance. Required: ₹${marginRequired.toFixed(2)}, Available: ₹${walletBalance.toFixed(2)}. Add funds in Funds tab.`
      );
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const res = await api.post("/api/newOrder", {
        name: uid,
        qty: qtyNum,
        price: priceNum,
        mode: "BUY",
      });

      if (res.data?.wallet?.balance !== undefined) {
        setWalletBalance(res.data.wallet.balance);
      }

      setSuccessMessage(res.data?.message || `BUY order placed for ${uid}`);
      generalContext.triggerRefresh();
      setTimeout(() => {
        generalContext.closeBuyWindow();
      }, 600);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to place BUY order.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = (e) => {
    e.preventDefault();
    generalContext.closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="header">
        <h3>
          Buy {uid} <span>VIRTUAL PAPER TRADE</span>
        </h3>
      </div>
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              onChange={(e) => {
                setStockQuantity(e.target.value);
                setErrorMessage("");
              }}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0.05"
              step="0.05"
              onChange={(e) => {
                setStockPrice(e.target.value);
                setErrorMessage("");
              }}
              value={stockPrice}
            />
          </fieldset>
        </div>
        {errorMessage && (
          <p style={{ color: "rgb(250, 118, 78)", fontSize: "0.8rem", marginTop: "8px" }}>
            {errorMessage}
          </p>
        )}
        {successMessage && (
          <p style={{ color: "rgb(72, 194, 55)", fontSize: "0.8rem", marginTop: "8px" }}>
            {successMessage}
          </p>
        )}
      </div>

      <div className="buttons">
        <span>
          Margin ₹{marginRequired.toFixed(2)}
          {walletBalance !== null
            ? ` · Avail ₹${walletBalance.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
            : ""}
        </span>
        <div>
          <button
            type="button"
            className="btn btn-blue"
            style={{ border: "none", cursor: isSubmitting ? "not-allowed" : "pointer", opacity: isSubmitting ? 0.6 : 1 }}
            disabled={isSubmitting}
            onClick={handleBuyClick}
          >
            {isSubmitting ? "Placing..." : "Buy"}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            style={{ border: "none", cursor: "pointer" }}
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
