import React, { useState, useEffect, useContext } from "react";

import api from "../api";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const SellActionWindow = ({ uid, initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const [availableQty, setAvailableQty] = useState(0);
  const [isLoadingHolding, setIsLoadingHolding] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsLoadingHolding(true);
    api
      .get("/api/allHoldings")
      .then((res) => {
        const match = res.data.find(
          (stock) => stock.name.toUpperCase() === uid.toUpperCase()
        );
        if (match) {
          setAvailableQty(match.qty);
          if (!initialPrice) {
            setStockPrice(match.price);
          }
        } else {
          setAvailableQty(0);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch available holding:", err);
        setErrorMessage("Could not load available holdings.");
      })
      .finally(() => {
        setIsLoadingHolding(false);
      });
  }, [uid, initialPrice]);

  const qtyNum = Number(stockQuantity);
  const priceNum = Number(stockPrice);
  const estCredit =
    Number.isFinite(qtyNum) && Number.isFinite(priceNum)
      ? Math.max(0, qtyNum) * Math.max(0, priceNum)
      : 0;

  const handleSellClick = async (e) => {
    e.preventDefault();
    if (isSubmitting || isLoadingHolding) return;

    if (!Number.isInteger(qtyNum) || qtyNum <= 0) {
      setErrorMessage("Quantity must be a positive whole number.");
      return;
    }

    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setErrorMessage("Price must be greater than 0.");
      return;
    }

    if (availableQty <= 0) {
      setErrorMessage(`You do not own any shares of ${uid} in your holdings.`);
      return;
    }

    if (qtyNum > availableQty) {
      setErrorMessage(
        `Cannot sell ${qtyNum}. Available quantity for ${uid}: ${availableQty}.`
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
        mode: "SELL",
      });

      setSuccessMessage(res.data?.message || `SELL order placed for ${uid}`);
      generalContext.triggerRefresh();
      setTimeout(() => {
        generalContext.closeSellWindow();
      }, 600);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to place SELL order.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = (e) => {
    e.preventDefault();
    generalContext.closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="header" style={{ background: "#ff5722" }}>
        <h3>
          Sell {uid} <span>VIRTUAL PAPER TRADE</span>
        </h3>
      </div>
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="sell-qty"
              min="1"
              step="1"
              max={availableQty || undefined}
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
              id="sell-price"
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
          {isLoadingHolding
            ? "Checking holdings..."
            : `Avail qty: ${availableQty} · Est ₹${estCredit.toFixed(2)}`}
        </span>
        <div>
          <button
            type="button"
            className="btn"
            disabled={isSubmitting || isLoadingHolding}
            style={{
              background: "#ff5722",
              border: "none",
              cursor: isSubmitting || isLoadingHolding ? "not-allowed" : "pointer",
              opacity: isSubmitting || isLoadingHolding ? 0.6 : 1,
            }}
            onClick={handleSellClick}
          >
            {isSubmitting ? "Placing..." : "Sell"}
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

export default SellActionWindow;
