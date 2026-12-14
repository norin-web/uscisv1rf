import { Link } from "react-router";
import { ArrowUp, Mail } from "lucide-react";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import Btn, { AppleIcon } from "./Btn";
import PhoneFrame from "./PhoneFrame";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return (
    <footer className="ftr-wrap">
      <div className="ftr-shell">
        <div className="ftr-cta">
          <h2 className="ftr-cta__title">
            Keep every USCIS case and form organized.
          </h2>
          <p className="ftr-cta__sub">
            Track receipt numbers, follow milestones, and prepare printable PDF
            document packets on iPhone.
          </p>
          <div className="ftr-cta__btns">
            <Btn
              href={app.url}
              variant="white"
              badge={<AppleIcon size={14} />}
            >
              Download for iPhone
            </Btn>
            <Btn to="/contact" variant="ghost-dark">
              Contact support
            </Btn>
          </div>
          <div className="ftr-cta__phone">
            <PhoneFrame
              src="/images/screen-detail.webp"
              alt="Case Tracker Case Detail milestone timeline on iPhone"
              size="footer"
              cropBottom
            />
          </div>
        </div>

        <div className="ftr-card">
          <div className="ftr-card__top">
            <div className="ftr-card__brand">
              <Link to="/" className="ftr-brand-lockup">
                <img
                  src={img("/images/app-icon.png")}
                  alt=""
                  width={42}
                  height={42}
                  className="ftr-brand-lockup__icon"
                />
                <span>{site.brand}</span>
              </Link>
              <p className="ftr-card__desc">{site.tagline}</p>
              <a href={`mailto:${site.email}`} className="ftr-mail-pill">
                <Mail size={16} aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </div>

            <div className="ftr-card__cols">
              <div className="ftr-col">
                <div className="ftr-col__heading">Pages</div>
                <ul>
                  {nav.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ftr-col">
                <div className="ftr-col__heading">Help &amp; Legal</div>
                <ul>
                  <li>
                    <Link to="/feedback">Feedback</Link>
                  </li>
                  <li>
                    <Link to="/privacy">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/terms">Terms of Use</Link>
                  </li>
                  <li>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      App Store
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="ftr-card__bottom">
            <p className="ftr-disclaimer">{site.disclaimer}</p>
            <div className="ftr-meta">
              <span>
                © {site.copyrightYear} {site.brand}
              </span>
              <button
                type="button"
                className="ftr-top-btn"
                onClick={scrollToTop}
              >
                <span>Back to top</span>
                <ArrowUp size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="ftr-watermark" aria-hidden="true">
          {site.brand}
        </div>
      </div>
    </footer>
  );
}
