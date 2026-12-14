import { Link } from "react-router";
import { legalDocs, type LegalDocKey } from "../content/legal";
import { site } from "../content/site";

export default function LegalPage({ docKey }: { docKey: LegalDocKey }) {
  const doc = legalDocs[docKey];
  const otherKey: LegalDocKey = docKey === "privacy" ? "terms" : "privacy";
  const otherDoc = legalDocs[otherKey];

  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <h1 className="dossier-title">{doc.title}</h1>
          <p className="dossier-lead">{doc.lead}</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <article className="legal-sheet">
            {doc.sections.map((section) => (
              <div key={section.heading} className="legal-sheet__block">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            ))}

            <div className="legal-sheet__foot">
              <div className="legal-sheet__links">
                <span>
                  Contact:{" "}
                  <a className="text-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </span>
                <nav aria-label="Related legal document">
                  <Link
                    to={`/${otherKey}`}
                    className="text-link"
                    aria-current={undefined}
                  >
                    Read {otherDoc.title}
                  </Link>
                </nav>
              </div>
              <p className="legal-sheet__disc">{site.disclaimer}</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
