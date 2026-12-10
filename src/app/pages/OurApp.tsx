import { useState } from "react";
import { app, appTabs } from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "../components/AppleIcon";
import BottomCta from "../components/BottomCta";

export default function OurApp() {
  const [activeId, setActiveId] = useState<string>(appTabs[0].id);
  const current = appTabs.find((t) => t.id === activeId) ?? appTabs[0];

  return (
    <>
      <section className="inner-hero">
        <div className="container inner-hero-box">
          <h1 className="page-title">The App</h1>
          <p className="page-lead">
            Explore remote controls, swipe touchpad, channel keypad, Wi-Fi pairing, and media casting.
          </p>
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark btn-lg"
          >
            <AppleIcon size={18} />
            <span>Download on App Store</span>
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs-card">
            <div className="tabs-bar" role="tablist" aria-label="App screens">
              {appTabs.map((tab) => {
                const selected = tab.id === current.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={selected ? "tab-btn tab-btn-active" : "tab-btn"}
                    onClick={() => setActiveId(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="tabs-stage" role="tabpanel">
              <div className="tabs-copy">
                <h2 className="tabs-title">{current.title}</h2>
                <p className="tabs-body">{current.body}</p>
              </div>
              <div className="tabs-phone-col">
                <img
                  key={current.id}
                  src={img(current.image)}
                  alt={current.alt}
                  className="phone-img phone-tab"
                  width={290}
                  height={628}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BottomCta />
    </>
  );
}
