import { FormEvent, useState } from "react";
import { app, site } from "../content/site";
import AppleIcon from "../components/AppleIcon";

export default function Contact() {
  const [name, setName] = useState("");
  const [tvModel, setTvModel] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${site.brand} Support${tvModel ? ` (${tvModel})` : ""}`,
    );
    const lines = [
      name ? `Name: ${name}` : "",
      tvModel ? `Samsung TV Model: ${tvModel}` : "",
      "",
      message,
    ].filter((l, idx) => l !== "" || idx === 2);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">Contact</h1>
          <p className="page-lead">
            Reach THE SMILE LAB LIMITED for technical support, feedback, or privacy requests.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <form className="contact-card" onSubmit={handleSubmit}>
              <h2 className="contact-card-title">Send a message</h2>
              <p className="contact-card-sub">
                Opens your mail app addressed to{" "}
                <a href={`mailto:${site.email}`} className="inline-link">
                  {site.email}
                </a>
                .
              </p>

              <label className="field">
                <span className="field-label">Your name</span>
                <input
                  type="text"
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                />
              </label>

              <label className="field">
                <span className="field-label">Samsung TV model (optional)</span>
                <input
                  type="text"
                  className="field-input"
                  value={tvModel}
                  onChange={(e) => setTvModel(e.target.value)}
                  placeholder="e.g. QN55Q80C"
                />
              </label>

              <label className="field">
                <span className="field-label">Message</span>
                <textarea
                  className="field-input field-textarea"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                />
              </label>

              <button type="submit" className="btn-dark btn-lg">
                Compose Email
              </button>
            </form>

            <div className="contact-info-card">
              <h2 className="contact-card-title">Direct details</h2>
              <div className="contact-info-list">
                <div>
                  <div className="sheet-meta-label">Support Email</div>
                  <a href={`mailto:${site.email}`} className="inline-link">
                    {site.email}
                  </a>
                </div>
                <div>
                  <div className="sheet-meta-label">Operator</div>
                  <div className="sheet-meta-value">{site.operator}</div>
                </div>
                <div>
                  <div className="sheet-meta-label">Address</div>
                  <div className="sheet-meta-value">{site.address}</div>
                </div>
              </div>

              <a
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark contact-store-btn"
              >
                <AppleIcon size={16} />
                <span>Download on App Store</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
