function Navbar() {
  return (
    <nav className="navbar border-bottom bg-white py-3">
      <div className="container  d-flex justify-content-between align-items-center flex-wrap gap-3">
        
        <a className="navbar-brand" href="/">
          <img
            src="/Media/logo.svg"
            alt="Zerodha"
            style={{ width: "130px" }}
          />
        </a>

        <ul className="d-flex align-items-center flex-wrap gap-4 list-unstyled mb-0">
          <li>
            <a className="nav-link active" href="/signup">
              Signup
            </a>
          </li>

          <li>
            <a className="nav-link active" href="/about">
              About
            </a>
          </li>

          <li>
            <a className="nav-link active" href="/products">
              Products
            </a>
          </li>

          <li>
            <a className="nav-link active" href="/pricing">
              Pricing
            </a>
          </li>

          <li>
            <a className="nav-link active" href="/support">
              Support
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;