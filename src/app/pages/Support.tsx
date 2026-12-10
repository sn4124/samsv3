import { Link } from "react-router";
import { app, faq, site } from "../content/site";
import AppleIcon from "../components/AppleIcon";
import FaqAccordion from "../components/FaqAccordion";

export default function Support() {
  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">Support</h1>
          <p className="page-lead">
            Common setup, Wi-Fi discovery, and feature answers for Remote for Samsung TV.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FaqAccordion items={faq} heading="" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="support-card">
            <h2 className="support-card-title">Need direct help?</h2>
            <p className="support-card-body">
              Send your Samsung TV model and iOS version to{" "}
              <a href={`mailto:${site.email}`} className="inline-link">
                {site.email}
              </a>{" "}
              or use the contact form.
            </p>
            <div className="support-card-actions">
              <a href={`mailto:${site.email}`} className="btn-dark">
                Email {site.email}
              </a>
              <Link to="/contact" className="btn-light">
                Open Contact Form
              </Link>
              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <AppleIcon size={15} />
                <span>App Store</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
