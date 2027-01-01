import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import GeneralContext from "./GeneralContext";

const formatINR = (val) =>
  Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const Funds = () => {
  const { refreshTrigger, triggerRefresh } = useContext(GeneralContext);
  const [wallet, setWallet] = useState({
    balance: 0,
    openingBalance: 100000,
    totalDeposited: 0,
    usedMargin: 0,
  });
  const [showDepositForm, setShowDepositForm] = useState(false);
  const [depositAmount, setDepositAmount] = useState("10000");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api
      .get("/api/wallet")
      .then((res) => {
        setWallet(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch wallet:", err);
      });
  }, [refreshTrigger]);

  const handleDeposit = async (amountValue) => {
    if (isSubmitting) return;
    const amount = Number(amountValue);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid positive amount.");
      setMessage("");
      return;
    }

    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      const res = await api.post("/api/wallet/deposit", { amount });
      if (res.data?.wallet) {
        setWallet(res.data.wallet);
      }
      setMessage(res.data?.message || "Virtual funds added.");
      setShowDepositForm(false);
      triggerRefresh();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add virtual funds.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="funds">
        <p>Virtual paper-trading funds only — no real money involved </p>
        <button
          type="button"
          className="btn btn-green"
          style={{ border: "none", cursor: "pointer" }}
          onClick={() => {
            setShowDepositForm((prev) => !prev);
            setError("");
            setMessage("");
          }}
        >
          Add funds
        </button>
        <Link to="/orders" className="btn btn-blue">
          View history
        </Link>
      </div>

      {showDepositForm && (
        <div
          className="table"
          style={{ marginTop: "16px", background: "#fafafa" }}
        >
          <p style={{ fontSize: "0.9rem", marginBottom: "10px", color: "#313131" }}>
            Add Virtual Demo Funds (INR)
          </p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
            <input
              type="number"
              min="1"
              step="100"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid #ddd",
                borderRadius: "2px",
                fontSize: "0.9rem",
                width: "160px",
              }}
            />
            <button
              type="button"
              className="btn btn-green"
              disabled={isSubmitting}
              style={{ border: "none", cursor: "pointer" }}
              onClick={() => handleDeposit(depositAmount)}
            >
              {isSubmitting ? "Adding..." : "Deposit"}
            </button>
            <button
              type="button"
              className="btn btn-blue"
              disabled={isSubmitting}
              style={{ border: "none", cursor: "pointer" }}
              onClick={() => handleDeposit(10000)}
            >
              +₹10,000
            </button>
            <button
              type="button"
              className="btn btn-blue"
              disabled={isSubmitting}
              style={{ border: "none", cursor: "pointer" }}
              onClick={() => handleDeposit(50000)}
            >
              +₹50,000
            </button>
          </div>
        </div>
      )}

      {message && (
        <p style={{ color: "rgb(72, 194, 55)", fontSize: "0.85rem", marginTop: "12px" }}>
          {message}
        </p>
      )}
      {error && (
        <p style={{ color: "rgb(250, 118, 78)", fontSize: "0.85rem", marginTop: "12px" }}>
          {error}
        </p>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity (Virtual Wallet)</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">₹{formatINR(wallet.balance)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">₹{formatINR(wallet.usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">₹{formatINR(wallet.balance)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>₹{formatINR(wallet.openingBalance)}</p>
            </div>
            <div className="data">
              <p>Payin (Demo Deposits)</p>
              <p>₹{formatINR(wallet.totalDeposited)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link to="/holdings" className="btn btn-blue">
              View Holdings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
