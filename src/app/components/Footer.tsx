import { Link } from "react-router";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "./AppleIcon";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="brand-link footer-brand">
              <img
                src={img("/images/app-icon.png")}
                alt=""
                className="brand-icon"
                width={32}
                height={32}
              />
              <span className="brand-name">{site.brand}</span>
            </Link>
            <p className="footer-operator">{site.operator}</p>
            <p className="footer-address">{site.address}</p>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark footer-store-btn"
            >
              <AppleIcon size={15} />
              <span>App Store</span>
            </a>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Pages</h2>
            <ul className="footer-list">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Legal</h2>
            <ul className="footer-list">
              <li>
                <Link to="/privacy" className="footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="footer-link">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Support</h2>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${site.email}`} className="footer-link">
                  {site.email}
                </a>
              </li>
              <li>
                <Link to="/support" className="footer-link">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">{site.disclaimer}</p>
          <p className="footer-copy">{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
