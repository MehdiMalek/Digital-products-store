import "./Footer.css";
import { navLinks, site } from "../data/site.js";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-items">
        <div className="footer-about">
          <h2>{site.name}</h2>
          <p>
            فروشگاه اینترنتی {site.name} با ارائه محصولات باکیفیت، تجربه‌ای سریع و مطمئن از خرید آنلاین را برای شما
            فراهم می‌کند.
          </p>
        </div>

        <nav className="footer-links" aria-label="دسترسی سریع">
          <h3>دسترسی سریع</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="footer-contact">
          <h3>ارتباط با ما</h3>
          <ul>
            <li>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>{site.address}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l1.5 4-2 1.5a11 11 0 006 6L16 13.5l4 1.5v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
              </svg>
              <a href={`tel:${site.phone}`} className="latin" dir="ltr">
                {site.phone}
              </a>
            </li>
            <li>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </svg>
              <a href={`mailto:${site.email}`} className="latin" dir="ltr">
                {site.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} {site.name} - تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}

export default Footer;
