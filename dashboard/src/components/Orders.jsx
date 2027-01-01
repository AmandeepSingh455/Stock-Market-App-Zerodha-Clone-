import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import GeneralContext from "./GeneralContext";

const Orders = () => {
  const { refreshTrigger } = useContext(GeneralContext);
  const [allOrders, setAllOrders] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/api/allOrders"), api.get("/api/transactions")])
      .then(([ordersRes, txRes]) => {
        setAllOrders(ordersRes.data);
        setTransactions(txRes.data);
        setError("");
      })
      .catch((err) => {
        console.error("Failed to fetch orders/transactions:", err);
        setError("Failed to load orders.");
      });
  }, [refreshTrigger]);

  if (error) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {allOrders.length === 0 ? (
        <div className="orders" style={{ height: "auto", padding: "32px 0" }}>
          <div className="no-orders">
            <p>You haven't placed any orders today</p>

            <Link to={"/"} className="btn">
              Get started
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h3 className="title">Orders ({allOrders.length})</h3>

          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Price</th>
                  <th>Mode</th>
                </tr>
              </thead>
              <tbody>
                {allOrders.map((order, index) => {
                  const isBuy = String(order.mode).toUpperCase() === "BUY";
                  const modeClass = isBuy ? "profit" : "loss";

                  return (
                    <tr key={order._id || index}>
                      <td>{order.name}</td>
                      <td>{order.qty}</td>
                      <td>{Number(order.price).toFixed(2)}</td>
                      <td className={modeClass}>
                        {String(order.mode).toUpperCase()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {transactions.length > 0 && (
        <div style={{ marginTop: "32px" }}>
          <h3 className="title">Transaction History ({transactions.length})</h3>

          <div className="order-table">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Instrument</th>
                  <th>Qty.</th>
                  <th>Amount (₹)</th>
                  <th>Balance After (₹)</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, index) => {
                  const isCredit = tx.type === "DEPOSIT" || tx.type === "SELL";
                  const txClass = isCredit ? "profit" : "loss";

                  return (
                    <tr key={tx._id || index}>
                      <td className={txClass}>{tx.type}</td>
                      <td>{tx.name || "-"}</td>
                      <td>{tx.qty || "-"}</td>
                      <td className={txClass}>
                        {isCredit ? "+" : "-"}
                        {Number(tx.amount).toFixed(2)}
                      </td>
                      <td>{Number(tx.balanceAfter).toFixed(2)}</td>
                      <td>
                        {tx.createdAt
                          ? new Date(tx.createdAt).toLocaleString("en-IN")
                          : "-"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;
