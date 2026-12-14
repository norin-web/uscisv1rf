import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, FileText, Plus, X } from "lucide-react";
import {
  app,
  faq,
  guideHighlights,
  officialTools,
  supportedForms,
  workflowSteps,
} from "../content/site";
import Btn, { AppleIcon } from "../components/Btn";
import PhoneFrame from "../components/PhoneFrame";

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const prevStep = () =>
    setActiveStep((i) => (i === 0 ? workflowSteps.length - 1 : i - 1));
  const nextStep = () =>
    setActiveStep((i) => (i === workflowSteps.length - 1 ? 0 : i + 1));

  const leftFaqs = faq
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 0);
  const rightFaqs = faq
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 1);

  return (
    <div className="home">
      {/* 1. Hero — full-bleed dark rounded shell */}
      <section className="hero-wrap">
        <div className="hero-card">
          <div className="hero-grid">
            <div className="hero-col-left">
              <h1 className="hero-title">Track every step of your USCIS case.</h1>
            </div>

            <div className="hero-col-center">
              <PhoneFrame
                src="/images/screen-home.webp"
                alt="Case Tracker iPhone home screen showing active USCIS cases and AI assistant search"
                size="hero"
                cropBottom
              />
            </div>

            <div className="hero-col-right">
              <p className="hero-copy">
                Track receipt numbers, organize USCIS forms, and export PDF packets on iPhone.
              </p>
              <div className="hero-btns">
                <Btn
                  href={app.url}
                  variant="white"
                  badge={<AppleIcon size={14} />}
                >
                  Download for iPhone
                </Btn>
                <Btn href="#workflow" variant="ghost-dark" external={false}>
                  See how it works
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Static Supported USCIS Forms Band */}
      <section className="forms-strip" aria-labelledby="forms-strip-heading">
        <div className="container">
          <h2 id="forms-strip-heading" className="forms-strip__label">
            Prepared for USCIS forms
          </h2>
          <ul className="forms-strip__list">
            {supportedForms.map((item) => (
              <li key={item.code} className="forms-strip__item">
                <strong>{item.code}</strong>
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. AI Assistant 2-Column Split */}
      <section className="section">
        <div className="container">
          <div className="split-feature">
            <div className="split-feature__copy">
              <h2 className="sec-title">
                Clear answers on forms and RFE notices.
              </h2>
              <p className="sec-sub">
                Ask the built-in AI Assistant what a Request for Evidence means,
                check response deadlines, or clarify fields like A-Numbers while
                drafting your forms.
              </p>
              <div className="split-feature__btns">
                <Btn
                  to="/app"
                  variant="navy"
                  badge={<ArrowRight size={14} />}
                >
                  Explore all screens
                </Btn>
                <Btn href={app.url} variant="ghost">
                  Download on App Store
                </Btn>
              </div>
              <p className="split-feature__note">
                Informational guidance for USCIS forms and notices, not legal
                advice. Case Tracker does not submit forms via a USCIS API and
                is independent of USCIS.
              </p>
            </div>

            <div className="split-feature__media">
              <PhoneFrame
                src="/images/screen-ai.webp"
                alt="AI Assistant screen answering questions about Request for Evidence notices"
                size="feature"
                cropBottom
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Features Bento */}
      <section className="section section--tinted" id="features">
        <div className="container">
          <div className="sec-head sec-head--center">
            <h2 className="sec-title">Built for the whole filing workflow.</h2>
            <p className="sec-sub">
              Real screens from Case Tracker designed to keep milestones,
              supporting evidence, and official USCIS references clear.
            </p>
          </div>

          <div className="bento-grid">
            <article className="bento-card bento-card--wide">
              <div className="bento-card__text">
                <h3>Case Detail timeline</h3>
                <p>
                  Follow each milestone from Case Received and Biometrics Taken
                  to Under Review and Decision, with your Receipt Notice Date
                  and Priority Date kept in one view.
                </p>
                <ul className="bento-tools">
                  <li>Case Received</li>
                  <li>Biometrics Taken</li>
                  <li>Under Review</li>
                  <li>Decision</li>
                </ul>
              </div>
              <div className="bento-card__media bento-card__media--detail">
                <PhoneFrame
                  src="/images/screen-detail.webp"
                  alt="Case Detail screen showing timeline milestones and estimated remaining time"
                  size="compact"
                  cropBottom
                />
              </div>
            </article>

            <article className="bento-card bento-card--stack">
              <div className="bento-card__text">
                <h3>Evidence checklist &amp; PDF export</h3>
                <p>
                  Review photo requirements, check off passports, certificates,
                  and Form I-864, then generate a printable PDF package.
                </p>
              </div>
              <div className="bento-card__media bento-card__media--docs">
                <PhoneFrame
                  src="/images/screen-docs.webp"
                  alt="Documents Needed checklist with AI photo tip and document items"
                  size="compact"
                  cropBottom
                />
              </div>
            </article>

            <article className="bento-card bento-card--stack">
              <div className="bento-card__text">
                <h3>Guided form drafts</h3>
                <p>
                  Complete Form I-130 sections at your own pace with overall
                  progress tracking, inline Ask AI prompts, and automatic draft
                  saving.
                </p>
              </div>
              <div className="bento-card__media bento-card__media--form">
                <PhoneFrame
                  src="/images/screen-form.webp"
                  alt="Form I-130 step-by-step preparation screen with progress bar"
                  size="compact"
                  cropBottom
                />
              </div>
            </article>

            <article className="bento-card bento-card--wide">
              <div className="bento-card__text">
                <h3>Multi-case list &amp; official USCIS links</h3>
                <p>
                  Search tracked cases by form number and open official
                  government pages directly from Settings when you need
                  government-hosted timelines or calculators.
                </p>
                <ul className="bento-tools">
                  {officialTools.map((tool) => (
                    <li key={tool.name}>{tool.name}</li>
                  ))}
                </ul>
              </div>
              <div className="bento-card__media bento-card__media--cases">
                <PhoneFrame
                  src="/images/screen-cases.webp"
                  alt="My Cases searchable list with Form I-765, Form I-485, and Form I-130"
                  size="compact"
                  cropBottom
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. Interactive Workflow with vertical connector & mobile compact tabs */}
      <section className="section" id="workflow">
        <div className="container">
          <div className="sec-head">
            <h2 className="sec-title">How a case moves through the app.</h2>
            <p className="sec-sub">
              Select a stage to inspect the matching iPhone screen.
            </p>
          </div>

          <div
            className="workflow-mobile-tabs"
            role="tablist"
            aria-label="Workflow stages mobile"
          >
            {workflowSteps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={index === activeStep}
                aria-controls="workflow-panel"
                className={`screen-tab ${index === activeStep ? "is-active" : ""}`}
                onClick={() => setActiveStep(index)}
              >
                {step.short}
              </button>
            ))}
          </div>

          <div className="workflow-grid">
            <div
              className="workflow-steps"
              role="tablist"
              aria-label="App workflow stages"
            >
              {workflowSteps.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`wf-tab-${step.id}`}
                    aria-selected={isActive}
                    aria-controls="workflow-panel"
                    className={`workflow-step ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveStep(index)}
                  >
                    <span className="workflow-step__rail" aria-hidden="true">
                      <span className="workflow-step__dot" />
                    </span>
                    <span className="workflow-step__body">
                      <span className="workflow-step__title">{step.title}</span>
                      <span className="workflow-step__summary">
                        {step.summary}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="workflow-panel"
              role="tabpanel"
              aria-labelledby={`wf-tab-${workflowSteps[activeStep].id}`}
              className="workflow-stage"
            >
              <div className="slider-viewport">
                <div
                  className="slider-track"
                  style={{ transform: `translateX(-${activeStep * 100}%)` }}
                >
                  {workflowSteps.map((step) => (
                    <div key={step.id} className="slider-slide">
                      <PhoneFrame
                        src={step.screen}
                        alt={step.alt}
                        size="feature"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="workflow-stage__bar">
                <p className="workflow-stage__caption">
                  {workflowSteps[activeStep].caption}
                </p>
                <div className="workflow-stage__arrows">
                  <button
                    type="button"
                    className="icon-circle"
                    aria-label="Previous screen"
                    onClick={prevStep}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="icon-circle"
                    aria-label="Next screen"
                    onClick={nextStep}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs — 2 independent vertical flex columns (zero gap under neighbor) */}
      <section className="section">
        <div className="container">
          <div className="sec-head sec-head--center">
            <h2 className="sec-title">Frequently asked.</h2>
            <p className="sec-sub">
              Straight answers on receipt numbers, PDF preparation, and official
              USCIS boundaries.
            </p>
          </div>

          <div className="faq-cols">
            {[leftFaqs, rightFaqs].map((col, ci) => (
              <div key={ci} className="faq-col">
                {col.map(({ item, idx }) => {
                  const isOpen = openFaq === idx;
                  const panelId = `home-faq-${idx}`;
                  return (
                    <div key={item.question} className="faq-card">
                      <button
                        type="button"
                        className="faq-card__trigger"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? panelId : undefined}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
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

          <div className="faq-foot">
            <span>Need troubleshooting details?</span>
            <Btn to="/support" variant="ghost">
              Visit Support
            </Btn>
          </div>
        </div>
      </section>

      {/* 7. Inside the Guide Tab */}
      <section className="section">
        <div className="container">
          <div className="sec-row-head">
            <h2 className="sec-title">Inside the Guide tab.</h2>
            <Btn to="/app" variant="navy" badge={<ArrowRight size={14} />}>
              Explore the app
            </Btn>
          </div>

          <div className="guides-grid">
            {guideHighlights.map((guide) => (
              <article key={guide.title} className="guide-card">
                <div className="guide-card__banner">
                  <FileText size={20} aria-hidden="true" />
                  <span>{guide.noticeCodes}</span>
                </div>
                <div className="guide-card__inner">
                  <div className="guide-card__meta">
                    <span className="guide-card__topic">{guide.topic}</span>
                    <span className="guide-card__time">{guide.readTime}</span>
                  </div>
                  <h3 className="guide-card__title">{guide.title}</h3>
                  <p className="guide-card__summary">{guide.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
