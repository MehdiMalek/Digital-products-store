import { useEffect, useState } from "react";
import "./Header.css";
import ThemeToggle from "./ThemeToggle.jsx";
import { navLinks, site } from "../data/site.js";

function Header({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // بستن منو با Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#home" className="logo" aria-label={`${site.name} - صفحه اصلی`}>
          {site.name}
        </a>

        <nav
          id="main-menu"
          className={menuOpen ? "nav is-open" : "nav"}
          aria-label="منوی اصلی"
        >
          <ul className="menu">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button type="button" className="cart-btn" aria-label={`سبد خرید، ${cartCount} کالا`}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4h2l2.2 11h10.6l2-8H6.2" />
              <circle cx="9" cy="19.5" r="1.4" />
              <circle cx="17" cy="19.5" r="1.4" />
            </svg>
            {cartCount > 0 && (
              <span className="cart-badge" aria-hidden="true">
                {cartCount}
              </span>
            )}
          </button>

          <ThemeToggle />
          <button type="button" className="btn login-btn">
            ورود
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-toggle-bars" aria-hidden="true" />
            <span className="visually-hidden">منو</span>
          </button>
        </div>
      </div>
      <span className="visually-hidden" role="status" aria-live="polite">
        {cartCount > 0 ? `${cartCount} کالا در سبد خرید است` : ""}
      </span>
    </header>
  );
}

export default Header;
