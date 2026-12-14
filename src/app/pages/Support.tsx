import { useState } from "react";
import { Mail, Plus, X } from "lucide-react";
import { site, supportArticles, type FaqItem } from "../content/site";
import Btn from "../components/Btn";

const categories: Array<"All" | FaqItem["category"]> = [
  "All",
  "Tracking",
  "Documents",
  "Official Tools",
];

export default function Support() {
  const [cat, setCat] = useState<"All" | FaqItem["category"]>("All");
  const [openKey, setOpenKey] = useState<string | null>(
    supportArticles[0].question,
  );

  const visible =
    cat === "All"
      ? supportArticles
      : supportArticles.filter((item) => item.category === cat);

  const leftItems = visible.filter((_, i) => i % 2 === 0);
  const rightItems = visible.filter((_, i) => i % 2 === 1);

  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <div className="dossier-head__row">
            <div>
              <h1 className="dossier-title">Support</h1>
              <p className="dossier-lead">
                Troubleshooting for receipt numbers, PDF exports, and official tools.
              </p>
            </div>
            <a href={`mailto:${site.email}`} className="ftr-mail-pill ftr-mail-pill--top">
              <Mail size={16} aria-hidden="true" />
              <span>{site.email}</span>
            </a>
          </div>

          <div
            className="screen-tabs screen-tabs--scroll"
            role="tablist"
            aria-label="Support topics"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                id={`sup-tab-${item.toLowerCase().replace(/\s+/g, "-")}`}
                aria-selected={cat === item}
                aria-controls="support-faq-panel"
                className={`screen-tab ${cat === item ? "is-active" : ""}`}
                onClick={() => setCat(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div
            id="support-faq-panel"
            role="tabpanel"
            aria-labelledby={`sup-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            className="faq-cols"
          >
            {[leftItems, rightItems].map((col, ci) => (
              <div key={ci} className="faq-col">
                {col.map((item, idx) => {
                  const isOpen = openKey === item.question;
                  const panelId = `support-faq-${ci}-${idx}`;
                  return (
                    <div key={item.question} className="faq-card">
                      <button
                        type="button"
                        className="faq-card__trigger"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? panelId : undefined}
                        onClick={() =>
                          setOpenKey(isOpen ? null : item.question)
                        }
                      >
                        <span className="faq-card__q">{item.question}</span>
                        <span className="faq-card__icon" aria-hidden="true">
                          {isOpen ? <X size={16} /> : <Plus size={16} />}
                        </span>
                      </button>
                      {isOpen && (
                        <div id={panelId} className="faq-card__body">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="support-dossier-note">
            <p>
              Did not find your answer? Send the screen name and iPhone model to{" "}
              <a className="text-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              or compose a structured message on the Contact page.
            </p>
            <Btn to="/contact" variant="primary">
              Compose message
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}
