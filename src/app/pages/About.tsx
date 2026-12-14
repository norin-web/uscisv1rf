import { app, site, supportedForms } from "../content/site";
import Btn, { AppleIcon } from "../components/Btn";
import PhoneFrame from "../components/PhoneFrame";

const dossierEntries = [
  {
    label: "Purpose",
    heading: "One iPhone workspace for USCIS tracking and paperwork",
    body: "Case Tracker brings together receipt-number status tracking, step-by-step USCIS form drafts, supporting evidence checklists, plain-language notice guides, and an in-app AI Assistant.",
  },
  {
    label: "Covered forms",
    heading: "USCIS forms only",
    body: `Document Preparation is focused strictly on USCIS forms: ${supportedForms
      .map((f) => `${f.code} (${f.name})`)
      .join(", ")}. Consular visa applications processed outside USCIS are not included.`,
  },
  {
    label: "PDF export",
    heading: "Local drafts and printable packets, no USCIS API filing",
    body: "Form progress is saved automatically on your device as you work. When your evidence checklist is complete, Case Tracker generates a PDF document package for your review and official submission. The app does not submit forms via any USCIS API.",
  },
  {
    label: "Independence",
    heading: "Not affiliated with USCIS or the U.S. government",
    body: `${site.disclaimer} Built-in AI explanations and Guide articles are for general informational reference and do not constitute legal advice.`,
  },
] as const;

export default function About() {
  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <h1 className="dossier-title">About Case Tracker.</h1>
          <p className="dossier-lead">
            Product scope, supported USCIS forms, and clear government boundaries.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="about-dossier">
            <div className="dossier-rows">
              {dossierEntries.map((entry) => (
                <div key={entry.label} className="dossier-row">
                  <div className="dossier-row__label">{entry.label}</div>
                  <div className="dossier-row__main">
                    <h2>{entry.heading}</h2>
                    <p>{entry.body}</p>
                  </div>
                </div>
              ))}

              <div className="dossier-row">
                <div className="dossier-row__label">Inbox</div>
                <div className="dossier-row__main">
                  <h2>Direct support inbox</h2>
                  <p>
                    Questions about the app can be sent to{" "}
                    <a className="text-link" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                    .
                  </p>
                  <div className="dossier-row__actions">
                    <Btn
                      href={app.url}
                      variant="primary"
                      badge={<AppleIcon size={14} />}
                    >
                      Download for iPhone
                    </Btn>
                    <Btn to="/contact" variant="ghost">
                      Open Contact page
                    </Btn>
                  </div>
                </div>
              </div>
            </div>

            <aside className="about-dossier__aside">
              <PhoneFrame
                src="/images/screen-form.webp"
                alt="Form I-130 guided preparation draft screen inside Case Tracker"
                size="feature"
              />
              <p className="about-dossier__caption">
                Guided Form I-130 draft with automatic saving and inline Ask AI help.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
