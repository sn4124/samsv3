import {
  app,
  bento,
  factCards,
  faq,
  featureRows,
  hero,
  introStatement,
} from "../content/site";
import { img } from "../utils/img";
import AppleIcon from "../components/AppleIcon";
import FaqAccordion from "../components/FaqAccordion";
import BottomCta from "../components/BottomCta";

export default function Home() {
  const showcaseCards = featureRows.filter((item) => item.id !== "remote");

  return (
    <>
      <section className="hero-section">
        <div className="container hero-inner">
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-subtitle">{hero.subtitle}</p>

          <div className="hero-stage">
            <div className="hero-rings" aria-hidden="true" />
            <div className="hero-phones">
              <img
                src={img("/images/screen-touchpad.webp")}
                alt="Touchpad navigation screen"
                className="phone-img phone-side phone-side-left"
                width={260}
                height={563}
              />
              <img
                src={img("/images/screen-remote.webp")}
                alt="Remote for Samsung TV main remote interface"
                className="phone-img phone-center"
                width={310}
                height={671}
              />
              <img
                src={img("/images/screen-connect.webp")}
                alt="Wi-Fi TV discovery screen"
                className="phone-img phone-side phone-side-right"
                width={260}
                height={563}
              />
            </div>
          </div>

          <div className="hero-cta-wrap">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark btn-lg"
            >
              <AppleIcon size={18} />
              <span>{hero.cta}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section statement-section">
        <div className="container">
          <p className="editorial-statement">{introStatement}</p>
        </div>
      </section>

      <section className="section facts-section">
        <div className="container">
          <div className="facts-stage">
            <div className="facts-col">
              <div className="fact-card">
                <div className="fact-value">{factCards[0].value}</div>
                <div className="fact-label">{factCards[0].label}</div>
              </div>
              <div className="fact-card">
                <div className="fact-value">{factCards[1].value}</div>
                <div className="fact-label">{factCards[1].label}</div>
              </div>
            </div>

            <div className="facts-phone-wrap">
              <img
                src={img("/images/screen-connect.webp")}
                alt="Remote for Samsung TV automatic Wi-Fi discovery"
                className="phone-img phone-showcase"
                width={300}
                height={650}
              />
            </div>

            <div className="facts-col">
              <div className="fact-card">
                <div className="fact-value">{factCards[2].value}</div>
                <div className="fact-label">{factCards[2].label}</div>
              </div>
              <div className="fact-card">
                <div className="fact-value">{factCards[3].value}</div>
                <div className="fact-label">{factCards[3].label}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Every control, right on your iPhone</h2>
            <p className="section-sub">
              Switch between directional buttons, swipe touchpad, channel keypad, and TV discovery in one tap.
            </p>
          </div>

          <div className="vivid-cards-grid">
            {showcaseCards.map((item) => (
              <div key={item.id} className="vivid-feature-card">
                <div className="vivid-feature-head">
                  <h3 className="feature-card-title">{item.title}</h3>
                  <p className="feature-card-body">{item.body}</p>
                </div>
                <div className="vivid-feature-media">
                  <img
                    src={img(item.image)}
                    alt={item.alt}
                    className="phone-img phone-bleed"
                    width={250}
                    height={541}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bento-section">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">{bento.heading}</h2>
          </div>

          <div className="bento-grid">
            <div className="bento-left-stack">
              <div className="bento-card">
                <h3 className="bento-title">{bento.leftTop.title}</h3>
                <p className="bento-body">{bento.leftTop.body}</p>
              </div>
              <div className="bento-card">
                <h3 className="bento-title">{bento.leftBottom.title}</h3>
                <p className="bento-body">{bento.leftBottom.body}</p>
              </div>
            </div>

            <div className="bento-card bento-tall">
              <div className="bento-tall-copy">
                <h3 className="bento-title">{bento.rightTall.title}</h3>
                <p className="bento-body">{bento.rightTall.body}</p>
              </div>
              <div className="bento-phone-wrap">
                <img
                  src={img(bento.rightTall.image)}
                  alt={bento.rightTall.alt}
                  className="phone-img phone-bento"
                  width={260}
                  height={563}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faqs" className="section faq-section">
        <div className="container">
          <FaqAccordion items={faq} />
        </div>
      </section>

      <BottomCta />
    </>
  );
}
