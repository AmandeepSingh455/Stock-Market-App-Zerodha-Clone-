import React, { useState, useEffect, useContext } from "react";
import {
  PieChartOutlined,
  MenuBookOutlined,
  CalculateOutlined,
  ReceiptLongOutlined,
  SearchOutlined,
} from "@mui/icons-material";
import api from "../api";
import GeneralContext from "./GeneralContext";
import { DoughnutChart } from "./DoughnoutChart";
import "./Apps.css";

const LEARNING_TOPICS = [
  {
    title: "Stocks & Equities",
    summary:
      "A stock represents partial ownership in a company. When you buy equity shares in a demo or real market, your return changes with the company's share price.",
  },
  {
    title: "Market vs. Limit Orders",
    summary:
      "A market order executes immediately at the best available price, while a limit order lets you specify the exact price at which you want to buy or sell.",
  },
  {
    title: "Average Cost & P&L",
    summary:
      "Average cost is the weighted mean price paid per share across purchases. Profit & Loss (P&L) compares current market value against total invested amount.",
  },
  {
    title: "Diversification",
    summary:
      "Spreading investments across multiple sectors and asset types helps reduce the impact of a single stock declining sharply.",
  },
  {
    title: "Bull vs. Bear Markets",
    summary:
      "A bull market refers to sustained rising prices and investor optimism, while a bear market describes sustained falling prices and cautious sentiment.",
  },
  {
    title: "Volume & Liquidity",
    summary:
      "Volume measures how many shares are traded during a period. High liquidity means a stock can be bought or sold easily without large price swings.",
  },
];

const GLOSSARY_TERMS = [
  { term: "NSE", def: "National Stock Exchange of India, one of the country's largest equity exchanges." },
  { term: "BSE", def: "Bombay Stock Exchange, Asia's oldest stock exchange located in Mumbai." },
  { term: "Nifty 50", def: "Benchmark index tracking the top 50 large-cap companies listed on the NSE." },
  { term: "Sensex", def: "Benchmark index tracking 30 well-established companies listed on the BSE." },
  { term: "LTP", def: "Last Traded Price — the price at which the most recent trade occurred." },
  { term: "P&L", def: "Profit and Loss — the difference between current value and invested cost." },
  { term: "IPO", def: "Initial Public Offering — when a private company offers shares to the public for the first time." },
  { term: "Dividend", def: "A portion of a company's earnings distributed to its shareholders." },
  { term: "Blue Chip", def: "Shares of large, financially stable, well-known companies with reliable histories." },
  { term: "ETF", def: "Exchange-Traded Fund — a basket of securities traded on an exchange like a stock." },
  { term: "Market Cap", def: "Total market value of a company's outstanding shares (share price × shares)." },
  { term: "P/E Ratio", def: "Price-to-Earnings ratio comparing a company's share price to its earnings per share." },
  { term: "Stop-Loss", def: "An order type designed to limit losses by selling when price drops to a set level." },
  { term: "Liquidity", def: "How quickly an asset can be converted into cash without significantly affecting its price." },
  { term: "Volatility", def: "The degree of variation in a trading price over time; higher volatility means wider swings." },
  { term: "CNC", def: "Cash and Carry — product type used for delivery-based equity trades held beyond one day." },
];

const CHART_COLORS = [
  "rgba(65, 132, 243, 0.7)",
  "rgba(76, 175, 80, 0.7)",
  "rgba(255, 87, 34, 0.7)",
  "rgba(255, 193, 7, 0.7)",
  "rgba(156, 39, 176, 0.7)",
  "rgba(0, 188, 212, 0.7)",
  "rgba(121, 85, 72, 0.7)",
];

const formatINR = (val) =>
  `₹${Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const escapeCsv = (value) => {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

const PortfolioOverviewTool = () => {
  const { refreshTrigger } = useContext(GeneralContext);
  const [holdings, setHoldings] = useState([]);
  const [wallet, setWallet] = useState({ balance: 0, usedMargin: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/api/allHoldings"), api.get("/api/wallet")])
      .then(([hRes, wRes]) => {
        setHoldings(hRes.data);
        setWallet(wRes.data);
        setError("");
      })
      .catch(() => setError("Unable to load demo portfolio data."));
  }, [refreshTrigger]);

  const totalInvested = holdings.reduce((s, h) => s + h.avg * h.qty, 0);
  const currentValue = holdings.reduce((s, h) => s + h.price * h.qty, 0);
  const pnl = currentValue - totalInvested;
  const pnlPct = totalInvested > 0 ? (pnl / totalInvested) * 100 : 0;

  const chartData = {
    labels: holdings.map((h) => h.name),
    datasets: [
      {
        label: "Current Value (₹)",
        data: holdings.map((h) => Number((h.price * h.qty).toFixed(2))),
        backgroundColor: holdings.map(
          (_, i) => CHART_COLORS[i % CHART_COLORS.length]
        ),
        borderColor: "#fff",
        borderWidth: 1,
      },
    ],
  };

  if (error) {
    return <p style={{ color: "rgb(250, 118, 78)" }}>{error}</p>;
  }

  return (
    <div>
      <div className="app-kpi-grid">
        <div className="app-kpi-card">
          <span>Total Invested</span>
          <strong>{formatINR(totalInvested)}</strong>
        </div>
        <div className="app-kpi-card">
          <span>Current Value</span>
          <strong>{formatINR(currentValue)}</strong>
        </div>
        <div className="app-kpi-card">
          <span>Total P&amp;L</span>
          <strong style={{ color: pnl >= 0 ? "rgb(72, 194, 55)" : "rgb(250, 118, 78)" }}>
            {formatINR(pnl)} ({pnlPct >= 0 ? "+" : ""}
            {pnlPct.toFixed(2)}%)
          </strong>
        </div>
        <div className="app-kpi-card">
          <span>Virtual Cash</span>
          <strong>{formatINR(wallet.balance)}</strong>
        </div>
      </div>

      {holdings.length > 0 ? (
        <div className="app-chart-box">
          <DoughnutChart data={chartData} />
        </div>
      ) : (
        <p style={{ color: "rgb(145, 145, 145)", fontSize: "0.9rem" }}>
          No demo holdings available to visualize yet.
        </p>
      )}
    </div>
  );
};

const LearningCenterTool = () => (
  <div className="app-topic-list">
    {LEARNING_TOPICS.map((topic) => (
      <div className="app-topic-card" key={topic.title}>
        <h4>{topic.title}</h4>
        <p>{topic.summary}</p>
      </div>
    ))}
  </div>
);

const FinancialCalculatorTool = () => {
  const [tab, setTab] = useState("percentage");
  const [pctValue, setPctValue] = useState("15");
  const [baseValue, setBaseValue] = useState("10000");

  const [principal, setPrincipal] = useState("50000");
  const [rate, setRate] = useState("10");
  const [years, setYears] = useState("5");

  const [buyPrice, setBuyPrice] = useState("1000");
  const [sellPrice, setSellPrice] = useState("1250");
  const [qty, setQty] = useState("10");

  const pctResult = (Number(pctValue) / 100) * Number(baseValue);

  const p = Number(principal) || 0;
  const r = Number(rate) || 0;
  const t = Number(years) || 0;
  const compoundTotal = p * Math.pow(1 + r / 100, t);
  const compoundInterest = compoundTotal - p;

  const invested = (Number(buyPrice) || 0) * (Number(qty) || 0);
  const sold = (Number(sellPrice) || 0) * (Number(qty) || 0);
  const returnAmt = sold - invested;
  const returnPct = invested > 0 ? (returnAmt / invested) * 100 : 0;

  return (
    <div>
      <div className="app-tabs">
        <button
          type="button"
          className={`app-tab ${tab === "percentage" ? "active" : ""}`}
          onClick={() => setTab("percentage")}
        >
          Percentage
        </button>
        <button
          type="button"
          className={`app-tab ${tab === "compound" ? "active" : ""}`}
          onClick={() => setTab("compound")}
        >
          Compound Interest
        </button>
        <button
          type="button"
          className={`app-tab ${tab === "return" ? "active" : ""}`}
          onClick={() => setTab("return")}
        >
          Return (ROI)
        </button>
      </div>

      {tab === "percentage" && (
        <>
          <div className="app-form-grid">
            <div className="app-field">
              <label>Percentage (%)</label>
              <input
                type="number"
                value={pctValue}
                onChange={(e) => setPctValue(e.target.value)}
              />
            </div>
            <div className="app-field">
              <label>Base Value</label>
              <input
                type="number"
                value={baseValue}
                onChange={(e) => setBaseValue(e.target.value)}
              />
            </div>
          </div>
          <div className="app-result-box">
            <strong>{pctValue || 0}%</strong> of{" "}
            <strong>{Number(baseValue || 0).toLocaleString("en-IN")}</strong> ={" "}
            <strong>
              {Number.isFinite(pctResult)
                ? pctResult.toLocaleString("en-IN", { maximumFractionDigits: 2 })
                : "0"}
            </strong>
          </div>
        </>
      )}

      {tab === "compound" && (
        <>
          <div className="app-form-grid">
            <div className="app-field">
              <label>Principal (₹)</label>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
              />
            </div>
            <div className="app-field">
              <label>Annual Rate (%)</label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </div>
            <div className="app-field">
              <label>Time Period (Years)</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </div>
          </div>
          <div className="app-result-box">
            <div>Future Value: <strong>{formatINR(compoundTotal)}</strong></div>
            <div>Interest Earned: <strong>{formatINR(compoundInterest)}</strong></div>
            <div style={{ fontSize: "0.78rem", color: "rgb(145, 145, 145)", marginTop: "6px" }}>
              Hypothetical annual compounding calculation for educational use only.
            </div>
          </div>
        </>
      )}

      {tab === "return" && (
        <>
          <div className="app-form-grid">
            <div className="app-field">
              <label>Buy Price (₹)</label>
              <input
                type="number"
                value={buyPrice}
                onChange={(e) => setBuyPrice(e.target.value)}
              />
            </div>
            <div className="app-field">
              <label>Sell Price (₹)</label>
              <input
                type="number"
                value={sellPrice}
                onChange={(e) => setSellPrice(e.target.value)}
              />
            </div>
            <div className="app-field">
              <label>Quantity</label>
              <input
                type="number"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
          </div>
          <div className="app-result-box">
            <div>Invested: <strong>{formatINR(invested)}</strong></div>
            <div>Final Value: <strong>{formatINR(sold)}</strong></div>
            <div>
              Estimated Return:{" "}
              <strong style={{ color: returnAmt >= 0 ? "rgb(72, 194, 55)" : "rgb(250, 118, 78)" }}>
                {formatINR(returnAmt)} ({returnPct >= 0 ? "+" : ""}
                {returnPct.toFixed(2)}%)
              </strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const TransactionReportsTool = () => {
  const { refreshTrigger } = useContext(GeneralContext);
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/api/transactions")
      .then((res) => {
        setTransactions(res.data);
        setError("");
      })
      .catch(() => setError("Unable to load transaction history."));
  }, [refreshTrigger]);

  const handleDownloadCsv = () => {
    const header = [
      "Date",
      "Type",
      "Instrument",
      "Qty",
      "Price",
      "Amount",
      "Balance After",
      "Note",
    ];
    const rows = transactions.map((tx) => [
      tx.createdAt ? new Date(tx.createdAt).toISOString() : "",
      tx.type,
      tx.name || "",
      tx.qty || "",
      tx.price || "",
      tx.amount,
      tx.balanceAfter,
      tx.note || "",
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "stockmarket-demo-transactions.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (error) {
    return <p style={{ color: "rgb(250, 118, 78)" }}>{error}</p>;
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
        <p style={{ fontSize: "0.85rem", color: "rgb(130, 130, 130)" }}>
          {transactions.length} demo transaction(s) recorded
        </p>
        <button
          type="button"
          className="app-download-btn"
          disabled={transactions.length === 0}
          onClick={handleDownloadCsv}
        >
          Download CSV
        </button>
      </div>

      {transactions.length === 0 ? (
        <p style={{ fontSize: "0.9rem", color: "rgb(145, 145, 145)" }}>
          No virtual transactions yet. Deposit funds or place a demo trade to generate reports.
        </p>
      ) : (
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
              {transactions.map((tx, i) => {
                const isCredit = tx.type === "DEPOSIT" || tx.type === "SELL";
                return (
                  <tr key={tx._id || i}>
                    <td className={isCredit ? "profit" : "loss"}>{tx.type}</td>
                    <td>{tx.name || "-"}</td>
                    <td>{tx.qty || "-"}</td>
                    <td className={isCredit ? "profit" : "loss"}>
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
      )}
    </div>
  );
};

const MarketGlossaryTool = () => {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const filtered = GLOSSARY_TERMS.filter(
    (item) =>
      item.term.toLowerCase().includes(normalized) ||
      item.def.toLowerCase().includes(normalized)
  );

  return (
    <div>
      <input
        type="text"
        className="app-search-input"
        placeholder="Search financial terms (e.g. Nifty, P&L, IPO)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="app-topic-list">
        {filtered.length === 0 ? (
          <p style={{ fontSize: "0.9rem", color: "rgb(145, 145, 145)" }}>
            No terms match "{query}".
          </p>
        ) : (
          filtered.map((item) => (
            <div className="app-topic-card" key={item.term}>
              <h4>{item.term}</h4>
              <p>{item.def}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const TOOLS = [
  {
    id: "overview",
    title: "Portfolio Overview",
    description:
      "Visualize your demo holdings, total investment, P&L, and allocation with interactive charts.",
    icon: PieChartOutlined,
    color: "#4184f3",
    bg: "#eef4fe",
    component: PortfolioOverviewTool,
  },
  {
    id: "learning",
    title: "Market Learning Center",
    description:
      "Learn essential stock market terminology, order types, diversification, and trading concepts.",
    icon: MenuBookOutlined,
    color: "#4caf50",
    bg: "#eef8ef",
    component: LearningCenterTool,
  },
  {
    id: "calculator",
    title: "Financial Calculator",
    description:
      "Run hypothetical percentage, compound interest, and return (ROI) calculations.",
    icon: CalculateOutlined,
    color: "#ff5722",
    bg: "#fff1ec",
    component: FinancialCalculatorTool,
  },
  {
    id: "reports",
    title: "Transaction Reports",
    description:
      "Preview your demo virtual wallet and trade transaction history and export it as CSV.",
    icon: ReceiptLongOutlined,
    color: "#7b61ff",
    bg: "#f2effe",
    component: TransactionReportsTool,
  },
  {
    id: "glossary",
    title: "Market Glossary",
    description:
      "Search clear definitions for common equity, index, order, and valuation terms.",
    icon: SearchOutlined,
    color: "#009688",
    bg: "#e9f6f5",
    component: MarketGlossaryTool,
  },
];

const Apps = () => {
  const [activeToolId, setActiveToolId] = useState(null);
  const activeTool = TOOLS.find((t) => t.id === activeToolId);

  if (activeTool) {
    const ToolComponent = activeTool.component;
    return (
      <div>
        <div className="app-tool-header">
          <h3 className="title" style={{ marginBottom: 0 }}>
            {activeTool.title}
          </h3>
          <button
            type="button"
            className="app-back-btn"
            onClick={() => setActiveToolId(null)}
          >
            ← Back to Apps
          </button>
        </div>
        <ToolComponent />
      </div>
    );
  }

  return (
    <div>
      <div className="apps-header">
        <h3 className="title" style={{ marginBottom: 0 }}>
          Apps &amp; Learning Tools
        </h3>
        <p className="apps-subtitle">
          Educational, demo-based tools powered by your virtual portfolio data.
        </p>
      </div>

      <div className="apps-grid">
        {TOOLS.map((tool) => {
          const IconComponent = tool.icon;
          return (
            <div className="app-card" key={tool.id}>
              <div>
                <div
                  className="app-card-icon"
                  style={{ background: tool.bg, color: tool.color }}
                >
                  <IconComponent />
                </div>
                <h4>{tool.title}</h4>
                <p>{tool.description}</p>
              </div>
              <button
                type="button"
                className="app-open-btn"
                onClick={() => setActiveToolId(tool.id)}
              >
                Open
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Apps;
