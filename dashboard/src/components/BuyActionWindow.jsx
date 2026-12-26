import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import api from "../api";
import { DEMO_MODE } from "../config";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBuyClick = async (e) => {
    e.preventDefault();
    if (DEMO_MODE) {
      setErrorMessage("Read-only demo mode: order submission is disabled.");
      return;
    }
    if (isSubmitting) return;

    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    if (!Number.isInteger(qty) || qty <= 0) {
      setErrorMessage("Quantity must be a positive whole number.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setErrorMessage("Price must be greater than 0.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const res = await api.post("/api/newOrder", {
        name: uid,
        qty,
        price,
        mode: "BUY",
      });

      generalContext.triggerRefresh();
      alert(res.data?.message || `BUY order placed for ${uid}`);
      generalContext.closeBuyWindow();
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

  const marginRequired =
    Number.isFinite(Number(stockQuantity)) &&
    Number.isFinite(Number(stockPrice))
      ? (Math.max(0, Number(stockQuantity)) * Math.max(0, Number(stockPrice))).toFixed(2)
      : "0.00";

  return (
    <div className="container" id="buy-window" draggable="true">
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
              onChange={(e) => setStockQuantity(e.target.value)}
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
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
        {errorMessage && (
          <p style={{ color: "rgb(250, 118, 78)", fontSize: "0.8rem", marginTop: "8px" }}>
            {errorMessage}
          </p>
        )}
      </div>

      <div className="buttons">
        <span>Margin required ₹{marginRequired}</span>
        <div>
          <Link
            to=""
            className="btn btn-blue"
            onClick={handleBuyClick}
            style={
              isSubmitting || DEMO_MODE
                ? { opacity: 0.6, pointerEvents: "none" }
                : undefined
            }
          >
            {DEMO_MODE ? "Demo Only" : isSubmitting ? "Placing..." : "Buy"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
