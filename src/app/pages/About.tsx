import { Link } from "react-router";
import { about, app, site } from "../content/site";
import AppleIcon from "../components/AppleIcon";
import BottomCta from "../components/BottomCta";

export default function About() {
  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">{about.title}</h1>
          <p className="page-lead">{about.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sheet-card">
            <div className="sheet-stack">
              {about.paragraphs.map((p) => (
                <p key={p} className="sheet-p">
                  {p}
                </p>
              ))}
            </div>

            <div className="sheet-meta">
              <div className="sheet-meta-item">
                <div className="sheet-meta-label">Company</div>
                <div className="sheet-meta-value">{site.operator}</div>
              </div>
              <div className="sheet-meta-item">
                <div className="sheet-meta-label">Address</div>
                <div className="sheet-meta-value">{site.address}</div>
              </div>
              <div className="sheet-meta-item">
                <div className="sheet-meta-label">Support Email</div>
                <div className="sheet-meta-value">
                  <a href={`mailto:${site.email}`} className="inline-link">
                    {site.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="sheet-actions">
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark"
              >
                <AppleIcon size={16} />
                <span>Download on App Store</span>
              </a>
              <Link to="/support" className="btn-light">
                Visit Support
              </Link>
              <Link to="/privacy" className="btn-light">
                Privacy Policy
              </Link>
              <Link to="/terms" className="btn-light">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
