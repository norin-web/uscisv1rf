import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, ExternalLink } from "lucide-react";
import { app, appScreens, officialTools } from "../content/site";
import Btn, { AppleIcon } from "../components/Btn";
import PhoneFrame from "../components/PhoneFrame";

export default function OurApp() {
  const [active, setActive] = useState(0);
  const current = appScreens[active];

  const prev = () =>
    setActive((i) => (i === 0 ? appScreens.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i === appScreens.length - 1 ? 0 : i + 1));

  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <div className="dossier-head__row">
            <div>
              <h1 className="dossier-title">Inside Case Tracker.</h1>
              <p className="dossier-lead">
                Inspect every iPhone screen for tracking, form drafts, checklists, and guides.
              </p>
            </div>
            <Btn
              href={app.url}
              variant="primary"
              badge={<AppleIcon size={14} />}
            >
              Download for iPhone
            </Btn>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div
            className="screen-tabs screen-tabs--scroll"
            role="tablist"
            aria-label="App screens"
          >
            {appScreens.map((screen, idx) => (
              <button
                key={screen.id}
                type="button"
                role="tab"
                id={`app-tab-${screen.id}`}
                aria-selected={idx === active}
                aria-controls="app-screen-panel"
                className={`screen-tab ${idx === active ? "is-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                {screen.tab}
              </button>
            ))}
          </div>

          <div
            id="app-screen-panel"
            role="tabpanel"
            aria-labelledby={`app-tab-${current.id}`}
            className="app-explorer"
          >
            <div className="app-explorer__stage">
              <div className="slider-viewport">
                <div
                  className="slider-track"
                  style={{ transform: `translateX(-${active * 100}%)` }}
                >
                  {appScreens.map((screen) => (
                    <div key={screen.id} className="slider-slide">
                      <PhoneFrame
                        src={screen.image}
                        alt={screen.alt}
                        size="feature"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="app-explorer__info">
              <span className="app-explorer__tab-name">{current.tab}</span>
              <h2 className="app-explorer__title">{current.title}</h2>
              <p className="app-explorer__desc">{current.description}</p>

              <ul className="app-explorer__list">
                {current.bullets.map((line) => (
                  <li key={line}>
                    <Check size={16} aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="app-explorer__controls">
                <button
                  type="button"
                  className="icon-circle"
                  aria-label="Previous app screen"
                  onClick={prev}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="icon-circle"
                  aria-label="Next app screen"
                  onClick={next}
                >
                  <ChevronRight size={18} />
                </button>
                <span className="app-explorer__count">
                  {active + 1} / {appScreens.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <h2 className="sec-title">Official government links in Settings.</h2>
            <p className="sec-sub">
              In-app shortcuts open official USCIS and Department of Labor web
              tools when you need government-hosted data.
            </p>
          </div>

          <div className="dossier-rows">
            {officialTools.map((tool) => (
              <div key={tool.name} className="dossier-row">
                <div className="dossier-row__label">{tool.section}</div>
                <div className="dossier-row__main">
                  <h3>
                    <span>{tool.name}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </h3>
                  <p>{tool.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
