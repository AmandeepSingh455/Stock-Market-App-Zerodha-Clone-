import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";

import api from "../api";
import { DEMO_MODE } from "../config";

import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const SellActionWindow = ({ uid, initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice);
  const [availableQty, setAvailableQty] = useState(0);
  const [isLoadingHolding, setIsLoadingHolding] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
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

  const handleSellClick = async (e) => {
    e.preventDefault();
    if (DEMO_MODE) {
      setErrorMessage("Read-only demo mode: order submission is disabled.");
      return;
    }
    if (isSubmitting || isLoadingHolding) return;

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

    if (availableQty <= 0) {
      setErrorMessage(`You do not own any shares of ${uid} in demo holdings.`);
      return;
    }

    if (qty > availableQty) {
      setErrorMessage(
        `Cannot sell ${qty}. Available quantity for ${uid}: ${availableQty}.`
      );
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const res = await api.post("/api/newOrder", {
        name: uid,
        qty,
        price,
        mode: "SELL",
      });

      generalContext.triggerRefresh();
      alert(res.data?.message || `SELL order placed for ${uid}`);
      generalContext.closeSellWindow();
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
              onChange={(e) => setStockQuantity(e.target.value)}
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
        <span>
          {isLoadingHolding
            ? "Checking holdings..."
            : `Available qty: ${availableQty}`}
        </span>
        <div>
          <Link
            to=""
            className="btn"
            style={{
              background: "#ff5722",
              ...(isSubmitting || isLoadingHolding || DEMO_MODE
                ? { opacity: 0.6, pointerEvents: "none" }
                : {}),
            }}
            onClick={handleSellClick}
          >
            {DEMO_MODE ? "Demo Only" : isSubmitting ? "Placing..." : "Sell"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
