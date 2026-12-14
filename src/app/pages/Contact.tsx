import { Mail } from "lucide-react";
import { site } from "../content/site";
import MailForm from "../components/MailForm";

export default function Contact() {
  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <h1 className="dossier-title">Contact</h1>
          <p className="dossier-lead">
            Send questions, bug reports, or feedback directly by email.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="contact-dossier">
            <div className="contact-dossier__aside">
              <h2>Direct email</h2>
              <p>
                Write from your mail app or pre-fill a message using the form.
                Do not include sensitive personal numbers or confidential USCIS
                notices in support emails.
              </p>

              <a href={`mailto:${site.email}`} className="ftr-mail-pill">
                <Mail size={16} aria-hidden="true" />
                <span>{site.email}</span>
              </a>

              <div className="contact-tips">
                <h3>Helpful details to include</h3>
                <ul>
                  <li>
                    Which screen you were using (Home, Case Detail, Form Drafts,
                    AI Assistant, or Guide)
                  </li>
                  <li>
                    The USCIS form code if relevant (for example Form I-130 or
                    Form I-485)
                  </li>
                  <li>Your iPhone model and what happened on screen</li>
                </ul>
              </div>
            </div>

            <div className="contact-dossier__form">
              <MailForm
                subject="Case Tracker Support Inquiry"
                submit="Compose email"
                fields={[
                  {
                    name: "name",
                    label: "Your name",
                    required: true,
                    auto: "name",
                    placeholder: "Alex Rivera",
                  },
                  {
                    name: "email",
                    label: "Your email",
                    type: "email",
                    required: true,
                    auto: "email",
                    placeholder: "you@example.com",
                  },
                  {
                    name: "topic",
                    label: "Topic",
                    required: true,
                    options: [
                      "Case tracking",
                      "Document preparation and PDF export",
                      "AI Assistant or Guides",
                      "Bug report",
                      "General feedback",
                    ],
                  },
                  {
                    name: "message",
                    label: "Message",
                    textarea: true,
                    required: true,
                    placeholder: "Describe your question or issue...",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
