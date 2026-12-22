
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-wrapper fixed-top">
      <div className="container">
        <nav className="navbar navbar-expand-md">

          <a className="navbar-brand" href="#">
            <img src="/images/icons/logo-sm.png" alt="Apple Logo" />
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <div
            className={`navbar-collapse mobile-nav-menu ${
              menuOpen ? "mobile-nav-open" : ""
            }`}
          >
            <ul className="navbar-nav nav-justified w-100">
              {["Mac", "iPhone", "iPad", "Watch", "TV", "Music", "Support"].map(
                (item) => (
                  <li className="nav-item" key={item}>
                    <a
                      className="nav-link"
                      href="#"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item}
                    </a>
                  </li>
                )
              )}

              <li className="nav-item">
                <a className="nav-link" href="#">
                  <img src="/images/icons/search-icon-sm.png" alt="Search" />
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  <img src="/images/icons/cart-sm.png" alt="Shopping bag" />
                </a>
              </li>
            </ul>
          </div>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;
