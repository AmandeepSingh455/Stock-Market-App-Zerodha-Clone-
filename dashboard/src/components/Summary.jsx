import React, { useState, useEffect, useContext } from "react";
import api from "../api";
import GeneralContext from "./GeneralContext";
import { useAuth } from "../context/AuthContext";

const Summary = () => {
  const { refreshTrigger } = useContext(GeneralContext);
  const { user } = useAuth();
  const [allHoldings, setAllHoldings] = useState([]);
  const [wallet, setWallet] = useState({
    balance: 0,
    openingBalance: 100000,
    usedMargin: 0,
  });

  useEffect(() => {
    Promise.all([api.get("/api/allHoldings"), api.get("/api/wallet")])
      .then(([holdingsRes, walletRes]) => {
        setAllHoldings(holdingsRes.data);
        setWallet(walletRes.data);
      })
      .catch((err) => {
        console.error("Failed to fetch summary data:", err);
      });
  }, [refreshTrigger]);

  const totalInvestment = allHoldings.reduce(
    (sum, stock) => sum + stock.avg * stock.qty,
    0
  );
  const currentValue = allHoldings.reduce(
    (sum, stock) => sum + stock.price * stock.qty,
    0
  );
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;
  const pnlClass = totalPnL >= 0 ? "profit" : "loss";

  const formatK = (value) => `${(Number(value || 0) / 1000).toFixed(2)}k`;

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.fullName || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity (Virtual Wallet)</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatK(wallet.balance)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatK(wallet.usedMargin)}</span>{" "}
            </p>
            <p>
              Opening balance <span>{formatK(wallet.openingBalance)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnlClass}>
              {formatK(totalPnL)}{" "}
              <small>
                {pnlPercent >= 0 ? "+" : ""}
                {pnlPercent.toFixed(2)}%
              </small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatK(currentValue)}</span>{" "}
            </p>
            <p>
              Investment <span>{formatK(totalInvestment)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
