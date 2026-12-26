import { useState } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  const [hover, setHover] = useState("");

  const button = {
    flex: "1 1 170px",
    margin: 6,
    boxSizing: "border-box",
    padding: "12px 16px",
    borderRadius: 6,
    fontSize: 15,
    fontWeight: 500,
    lineHeight: "22px",
    textDecoration: "none",
  };

  return (
    <main
      style={{
        minHeight: "clamp(440px, 64vh, 680px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "52px 20px",
        boxSizing: "border-box",
        textAlign: "center",
        background: "#fff",
        color: "#202936",
        fontFamily: "Inter, 'Segoe UI', Arial, sans-serif",
      }}
    >
      {/* 404 Design */}
      <svg
        viewBox="0 0 380 130"
        role="img"
        aria-label="Error 404"
        style={{
          width: "100%",
          maxWidth: "clamp(240px, 65vw, 344px)",
          marginBottom: 22,
        }}
      >
        <path
          d="M38 25v12m-6-6h12m292 54v12m-6-6h12"
          stroke="#a3c7f4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <g fill="#387ed1" fillRule="evenodd">
          <path d="M59 74 99 18h20v55h13v15h-13v20h-18V88H59Zm19-1h23V40Z" />
          <path d="M248 74 288 18h20v55h13v15h-13v20h-18V88h-42Zm19-1h23V40Z" />
        </g>

        <circle cx="186" cy="59" r="40" fill="#f3f8ff" />

        <path
          d="M149 46h74m-75 21h76m-56-42v68m18-74v80m18-74v68"
          stroke="#dbe9fc"
        />

        <path
          d="m151 75 18-17 13 9 20-22 13 9"
          fill="none"
          stroke="#3478ce"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        <circle cx="215" cy="54" r="4" fill="#3478ce" />

        <path
          d="m215 88 21 21"
          stroke="#205da7"
          strokeWidth="15"
          strokeLinecap="round"
        />

        <circle
          cx="186"
          cy="59"
          r="40"
          fill="none"
          stroke="#387ed1"
          strokeWidth="12"
        />
      </svg>

      <h1
        style={{
          margin: 0,
          fontSize: "clamp(30px, 4vw, 38px)",
          fontWeight: 600,
        }}
      >
        Page not found
      </h1>

      <p
        style={{
          margin: "12px 0 22px",
          color: "#586678",
          fontSize: 16,
          lineHeight: 1.65,
        }}
      >
        The page may have moved, or the link may be out of date.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          width: "100%",
          maxWidth: 372,
        }}
      >
        <Link
          to="/"
          onMouseEnter={() => setHover("home")}
          onMouseLeave={() => setHover("")}
          style={{
            ...button,
            color: "#fff",
            background: hover === "home" ? "#18569e" : "#276dc1",
          }}
        >
          ← Back to home
        </Link>

        <Link
          to="/support"
          onMouseEnter={() => setHover("support")}
          onMouseLeave={() => setHover("")}
          style={{
            ...button,
            color: "#225fa8",
            border: "1px solid #c8d9ef",
            background: hover === "support" ? "#f2f7fe" : "#fff",
          }}
        >
          Visit support
        </Link>
      </div>
    </main>
  );
}

export default NotFound;