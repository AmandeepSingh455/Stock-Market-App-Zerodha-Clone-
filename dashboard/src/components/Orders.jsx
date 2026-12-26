import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import GeneralContext from "./GeneralContext";

const Orders = () => {
  const { refreshTrigger } = useContext(GeneralContext);
  const [allOrders, setAllOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/allOrders")
      .then((res) => {
        setAllOrders(res.data);
        setError("");
      })
      .catch((err) => {
        console.error("Failed to fetch orders:", err);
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

  if (allOrders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders today</p>

          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({allOrders.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>Mode</th>
          </tr>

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
        </table>
      </div>
    </>
  );
};

export default Orders;
