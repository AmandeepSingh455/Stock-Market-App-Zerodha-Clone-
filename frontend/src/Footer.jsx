import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import { DASHBOARD_URL } from "./config";
import "./Footer.css";

const columns = {
  Account: [
    "Open demat account",
    "Minor demat account",
    "NRI demat account",
    "HUF demat account",
    "Commodity",
    "Dematerialisation",
    "Fund transfer",
    "MTF",
  ],
  Support: [
    "Contact us",
    "Support portal",
    "How to file a complaint?",
    "Status of your complaints",
    "Bulletin",
    "Circular",
    "Z-Connect blog",
    "Downloads",
  ],
  Company: [
    "About",
    "Philosophy",
    "Press & media",
    "Careers",
    "Zerodha Cares (CSR)",
    "Zerodha.tech",
    "Open source",
    "Referral program",
  ],
  "Quick links": [
    "Upcoming IPOs",
    "Brokerage charges",
    "Market holidays",
    "Economic calendar",
    "Calculators",
    "Markets",
    "Sectors",
    "Gift Nifty",
  ],
};

const bottomLinks = [
  "NSE",
  "BSE",
  "MCX",
  "MSEI",
  "Terms & conditions",
  "Policies & procedures",
  "Privacy policy",
  "Disclosure",
  "For investor's attention",
  "Investor charter",
  "Sitemap",
];

// Use the visible label as the key. Add your own routes here or pass a links prop.
// Example: <Footer links={{ Careers: "/careers", Instagram: "/social" }} />
const defaultLinks = {
  About: "/about",
  "Open demat account": "/signup",
  "Contact us": "/support",
  "Support portal": "/support",
  "Brokerage charges": "/pricing",
  "create a ticket here": "/support",
  "complaints@zerodha.com": "mailto:complaints@zerodha.com",
  "dp@zerodha.com": "mailto:dp@zerodha.com",
};

function FooterLink({ label, links, children, className }) {
  const href = links[label];
  const content = children ?? label;
  if (!href) {
    return <span className={className}>{content}</span>;
  }
  return (
    <a
      className={className}
      href={href}
      aria-label={children ? label : undefined}
    >
      {content}
    </a>
  );
}

function Brand() {
  const [missing, setMissing] = useState(false);
  return (
    <a className="zf-logo" href="/" aria-label="Zerodha home">
      {missing ? (
        <span className="zf-wordmark">
          <svg
            width="19"
            height="19"
            viewBox="0 0 19 19"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 2C10 2 17 9 17 18H1ZM9 1H18V10A20 20 0 0 0 9 1Z" />
          </svg>
          ZERODHA
        </span>
      ) : (
        <img
          src="/Media/logo.svg"
          alt="Zerodha"
          width="150"
          onError={() => setMissing(true)}
        />
      )}
    </a>
  );
}

// Inline SVG keeps the icons available without an icon package or CDN.
const socialIcons = {
  X: (
    <path
      fillRule="evenodd"
      d="M2 3h6.1l5.1 6.8L19.2 3h2.4l-7.3 8.3L22 21h-6.1l-5.4-7.1L4.2 21H1.8l7.6-8.6L2 3Zm3.4 1.7L16.8 19.3h1.9L7.3 4.7Z"
    />
  ),
  Facebook: (
    <path d="M2 2h20v20h-6.7v-7.9H18l.4-3h-3.1V9.2c0-.9.3-1.6 1.6-1.6h1.7V4.9c-.4-.1-1.3-.2-2.4-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H9.4v3H12V22H2Z" />
  ),
  Instagram: (
    <g>
      <g stroke="currentColor" fill="none" strokeWidth="2">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.3" />
        <circle cx="12" cy="12" r="4.4" />
      </g>
      <circle cx="17.8" cy="6.5" r="1.2" />
    </g>
  ),
  LinkedIn: (
    <path d="M3 9h4v13H3ZM5 2.2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8ZM10 9h3.8v1.8c.9-1.4 2.3-2.2 4.2-2.2 3.3 0 4.4 2.2 4.4 5.9V22h-4v-7c0-1.6-.4-3-2.1-3-1.8 0-2.3 1.4-2.3 3v7h-4Z" />
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M12 4C2.2 4 1 4.3 1 12s1.2 8 11 8 11-.3 11-8S21.8 4 12 4Zm-2 4.5v7l6-3.5Z"
    />
  ),
  WhatsApp: (
    <g>
      <path
        d="M3.8 16.7A9.4 9.4 0 1 1 7 20.2l-5 1.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M8.1 6.7c-.5 0-1.7 1.1-1.7 2.7 0 2.8 4.4 8.1 8.7 8.1 1.4 0 2.8-1.2 2.8-2.6 0-.4-2.8-1.7-3.1-1.6-.3.1-1 1.5-1.5 1.5-.7 0-4-2.4-4-3.5 0-.4 1.2-1.1 1.2-1.6L9.3 7c-.2-.3-.8-.3-1.2-.3Z" />
    </g>
  ),
  Telegram: (
    <path
      fillRule="evenodd"
      d="M12 1a11 11 0 1 0 0 22 11 11 0 1 0 0-22ZM5 11.6l12.8-5c.6-.2.9.1.8.7l-2.1 10.1c-.1.6-.5.7-1 .4l-4.3-3.2 5.1-5.1-6.9 4.3-4.4-1.4c-.5-.2-.5-.6 0-.8Z"
    />
  ),
};

function Socials({ links }) {
  const rows = [
    ["X", "Facebook", "Instagram", "LinkedIn"],
    ["YouTube", "WhatsApp", "Telegram"],
  ];
  return rows.map((row) => (
    <div className="zf-socials" key={row[0]}>
      {row.map((name) => (
        <FooterLink label={name} links={links} key={name}>
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            width="21"
            height="21"
            role="img"
            aria-label={name}
          >
            {socialIcons[name]}
          </svg>
        </FooterLink>
      ))}
    </div>
  ));
}
function StoreBadges({ links }) {
  return (
    <div className="zf-stores">
      <FooterLink className="zf-badge" links={links} label="Google Play">
        <svg width="21" height="24" viewBox="0 0 21 24" aria-hidden="true">
          <path d="M1 1L12 12 1 23Z" fill="#00b9f2" />
          <path d="M1 1Q1.6 0 3 1L16 8.5 12 12Z" fill="#00c578" />
          <path d="M12 12L16 8.5 20 11Q21.4 12 20 13L16 15.5Z" fill="#ffcd25" />
          <path d="M1 23L12 12 16 15.5 3 23Q1.6 24 1 23Z" fill="#f63553" />
        </svg>
        <span>
          <small>GET IT ON</small>Google Play
        </span>
      </FooterLink>
      <FooterLink className="zf-badge" links={links} label="App Store">
        <svg
          width="20"
          height="23"
          viewBox="0 0 22 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M11 6c-.2-3 2-5.3 5-5.8.2 2.5-2 5.7-5 5.8ZM19.7 8.8c-2.4 1.4-3 6.4.8 8.1-.6 2.3-3 6.7-5.3 6.7-1.4 0-2.5-1-4.3-1s-3 1-4.3 1C4 23.6.9 17.4.9 12.9c0-4.2 2.7-6.7 5.6-6.7 1.6 0 3.1 1.1 4.3 1.1 1.4 0 2.9-1.2 4.8-1.2 1.5 0 3.2.8 4.1 2.7Z" />
        </svg>
        <span>
          <small>Download on the</small>App Store
        </span>
      </FooterLink>
    </div>
  );
}

function Disclosures({ links }) {
  const link = (label) => (
    <FooterLink className="zf-reference" label={label} links={links} />
  );
  return (
    <section className="zf-notes" aria-label="Disclosures">
      <p>
        Zerodha Broking Limited: Member of NSE, BSE, MCX &amp; MSEI – SEBI
        Registration no.: INZ000031633 CDSL/NSDL: Depository services through
        Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN:
        U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars
        Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru -
        560078, Karnataka, India. For any complaints pertaining to securities
        broking please write to {link("complaints@zerodha.com")}, for DP related
        to {link("dp@zerodha.com")}. Please ensure you carefully read the Risk
        Disclosure Document as prescribed by SEBI | ICF
      </p>
      <p>
        Procedure to file a complaint on {link("SEBI SCORES/SMARTODR")}:
        Register on SCORES portal &amp; SMARTODR. Mandatory details for filing
        complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID.
        Benefits: Effective Communication, Speedy redressal of grievances
      </p>
      <p>
        {link("Smart Online Dispute Resolution")} |{" "}
        {link("Grievances Redressal Mechanism")} |{" "}
        {link("Project Jagrook by SEBI")}
      </p>
      <p>
        Investments in securities market are subject to market risks; read all
        the related documents carefully before investing.
      </p>
      <p>
        Attention investors: 1) Stock brokers can accept securities as margins
        from clients only by way of pledge in the depository system w.e.f
        September 01, 2020. 2) Update your e-mail and phone number with your
        stock broker / depository participant and receive OTP directly from
        depository on your e-mail and/or mobile number to create pledge. 3)
        Check your securities / MF / bonds in the consolidated account statement
        issued by NSDL/CDSL every month.
      </p>
      <p>
        India's largest broker based on networth as per NSE.{" "}
        {link("NSE broker factsheet")}
      </p>
      <p>
        &quot;Prevent unauthorised transactions in your account. Update your
        mobile numbers/email IDs with your stock brokers/depository
        participants. Receive information of your transactions directly from
        Exchange/Depositories on your mobile/email at the end of the day. Issued
        in the interest of investors. KYC is one time exercise while dealing in
        securities markets - once KYC is done through a SEBI registered
        intermediary (broker, DP, Mutual Fund etc.), you need not undergo the
        same process again when you approach another intermediary.&quot; Dear
        Investor, if you are subscribing to an IPO, there is no need to issue a
        cheque. Please write the Bank account number and sign the IPO
        application form to authorize your bank to make payment in case of
        allotment. In case of non allotment the funds will remain in your bank
        account. As a business we don't give stock tips, and have not authorized
        anyone to trade on behalf of others. If you find anyone claiming to be
        part of Zerodha and offering such services, please{" "}
        {link("create a ticket here")}.
      </p>
      <p>
        *Customers availing insurance advisory services offered by Ditto (Ditto
        Insurance Advisory Private Limited, formerly Tacterial Consulting
        Private Limited | IRDAI Registered Corporate Agent (Composite) License
        No CA0738) will not have access to the exchange investor grievance
        redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such
        products.
      </p>
      <p>
        Fixed deposit products offered on this platform are third-party products
        (TPP) and are not Exchange traded products. These are offered through
        Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI
        Registration No.: INZ000031633) is acting solely as a distributor for
        these products. Any disputes arising with respect to such distribution
        activity will not have access to SEBI SCORES/ODR, Exchange Investor
        Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are
        regulated by the Reserve Bank of India (RBI).
      </p>
    </section>
  );
}

export default function Footer({ links = {} }) {
  const { isAuthenticated } = useAuth();
  const urls = {
    ...defaultLinks,
    ...(isAuthenticated ? { "Open demat account": DASHBOARD_URL } : {}),
    ...links,
  };

  return (
    <footer className="zf-footer">
      <div className="zf-inner">
        <div className="zf-grid">
          <div className="zf-brand">
            <Brand />
            <p className="zf-copyright">
              &copy; 2010 - 2026, Not Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
            <Socials links={urls} />
            <StoreBadges links={urls} />
          </div>
          {Object.entries(columns).map(([title, items]) => (
            <nav className="zf-column" key={title} aria-label={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((label) => (
                  <li key={label}>
                    <FooterLink label={label} links={urls} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <Disclosures links={urls} />

        <nav aria-label="Exchanges and policies">
          <ul className="zf-bottom">
            {bottomLinks.map((label) => (
              <li key={label}>
                <FooterLink label={label} links={urls} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
