import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { app, nav, site } from "../content/site";
import { img } from "../utils/img";
import Btn, { AppleIcon } from "./Btn";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      html.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="hdr">
      <div className="hdr__inner">
        <Link to="/" className="hdr__brand" aria-label={`${site.brand} Home`}>
          <img
            src={img("/images/app-icon.png")}
            alt=""
            width={34}
            height={34}
            className="hdr__icon"
          />
          <span className="hdr__name">{site.brand}</span>
        </Link>

        <nav className="hdr__nav" aria-label="Main navigation">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `hdr__link ${isActive ? "is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hdr__actions">
          <Btn
            href={app.url}
            variant="primary"
            badge={<AppleIcon size={14} />}
            className="hdr__cta"
          >
            Download
          </Btn>
          <button
            type="button"
            className="hdr__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="hdr__drawer">
          <nav className="hdr__drawer-nav" aria-label="Mobile navigation">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `hdr__drawer-link ${isActive ? "is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Btn
            href={app.url}
            variant="primary"
            badge={<AppleIcon size={15} />}
            className="hdr__drawer-cta"
          >
            Download on App Store
          </Btn>
        </div>
      )}
    </header>
  );
}
