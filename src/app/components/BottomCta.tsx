import { app, site } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "./AppleIcon";

export default function BottomCta() {
  return (
    <section className="section">
      <div className="container">
        <div className="dark-cta-card">
          <div className="dark-cta-rings" aria-hidden="true" />
          <h2 className="dark-cta-title">Download {site.brand}</h2>
          <p className="dark-cta-sub">
            Requires {app.minIOS} or later. Available for iPhone and iPad on the App&nbsp;Store.
          </p>
          <div className="qr-box">
            <img
              src={img("/images/qr-appstore.svg")}
              alt={`QR code to download ${site.brand} on the App Store`}
              className="qr-image"
              width={168}
              height={168}
            />
            <span className="qr-caption">Scan with iPhone</span>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark btn-qr"
            >
              <AppleIcon size={16} />
              <span>App Store</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
