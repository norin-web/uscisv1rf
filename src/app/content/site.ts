export const site = {
  brand: "Case Tracker",
  subtitle: "USCIS Case Tracking Assistant for iPhone",
  tagline: "Track USCIS statuses, organize immigration forms, and prepare ready-to-print PDF packets on iPhone.",
  email: "ronjapro@steinapp.click",
  disclaimer:
    "Case Tracker is an independent iOS application and is not affiliated with, endorsed by, or officially connected to U.S. Citizenship and Immigration Services (USCIS) or the U.S. Department of Homeland Security.",
  copyrightYear: "2026",
} as const;

export const app = {
  id: "6834609102",
  url: "https://apps.apple.com/app/id6834609102",
  category: "USCIS Case Tracking Assistant",
} as const;

export const nav = [
  { label: "Home", to: "/" },
  { label: "App", to: "/app" },
  { label: "About", to: "/about" },
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
] as const;

export const supportedForms = [
  { code: "Form I-130", name: "Petition for Alien Relative" },
  { code: "Form I-485", name: "Adjustment of Status" },
  { code: "Form I-765", name: "Employment Authorization" },
  { code: "Form N-400", name: "Application for Naturalization" },
  { code: "Form I-131", name: "Travel Document" },
  { code: "Form I-864", name: "Affidavit of Support" },
] as const;

export const workflowSteps = [
  {
    id: "add-case",
    short: "Home",
    title: "Add your receipt number",
    summary: "Enter your 13-character USCIS receipt number to view active cases right on the Home screen.",
    screen: "/images/screen-home.webp",
    alt: "Case Tracker home screen with active USCIS cases, AI search bar, and guides",
    caption: "Home overview: quick AI prompt, active cases, and guides",
  },
  {
    id: "track-milestones",
    short: "Case Detail",
    title: "Follow every milestone",
    summary: "Open Case Detail to see timeline stages from Case Received and Biometrics Taken to Under Review and Decision.",
    screen: "/images/screen-detail.webp",
    alt: "Case Detail screen showing EAC receipt timeline, receipt notice date, and priority date",
    caption: "Case Detail: milestone timeline, receipt notice date, and priority date",
  },
  {
    id: "prepare-pdf",
    short: "Documents",
    title: "Prepare your PDF packet",
    summary: "Check off required documents such as passport copies, birth certificates, photos, and supporting forms, then generate a PDF package.",
    screen: "/images/screen-docs.webp",
    alt: "Documents Needed checklist with AI photo tip and Generate PDF Package button",
    caption: "Documents Needed: AI checklist tips and PDF package export",
  },
  {
    id: "guides-and-ai",
    short: "Guides",
    title: "Read guides and notice explainers",
    summary: "Search built-in USCIS basics and RFE guides covering I-797 notice types, receipt numbers, and cover letter preparation.",
    screen: "/images/screen-guide.webp",
    alt: "Guide tab showing USCIS Basics and Notices and Responding to an RFE articles",
    caption: "Guide library: decoding I-797 notices and responding to RFEs",
  },
] as const;

export const appScreens = [
  {
    id: "home",
    tab: "Home",
    title: "Everything in one clear dashboard",
    description:
      "Launch Case Tracker to ask the AI Assistant, review your active cases at a glance, start Document Preparation, or open curated USCIS guides.",
    bullets: [
      "Direct AI search bar with quick question prompts",
      "Horizontal case strip showing form type and current status",
      "One-tap actions to add an existing case or prepare documents",
    ],
    image: "/images/screen-home.webp",
    alt: "Case Tracker Home dashboard screen on iPhone",
  },
  {
    id: "cases",
    tab: "My Cases",
    title: "Search and manage multiple cases",
    description:
      "Keep family petitions, work authorization requests, and adjustment of status filings organized in a searchable case list.",
    bullets: [
      "Search tracked cases by form number such as I-485 or I-130",
      "Clear status badges for Approved, Processing, Case Received, and RFE Issued",
      "Tap any entry to inspect full milestone dates",
    ],
    image: "/images/screen-cases.webp",
    alt: "My Cases list screen with search bar and status badges",
  },
  {
    id: "detail",
    tab: "Case Detail",
    title: "Milestone timeline and key dates",
    description:
      "Review each step of your application, from Case Received and Biometrics Taken to Under Review and Decision, alongside your Receipt Notice Date and Priority Date.",
    bullets: [
      "Structured vertical progress timeline",
      "Receipt Notice Date and Priority Date fields in one view",
      "Estimated remaining timeframe context for your stage",
    ],
    image: "/images/screen-detail.webp",
    alt: "Case Detail milestone timeline screen",
  },
  {
    id: "form",
    tab: "Form Drafts",
    title: "Guided USCIS form preparation",
    description:
      "Work through forms such as Form I-130 section by section with overall progress tracking, inline Ask AI help on fields like A-Number, and automatic draft saving.",
    bullets: [
      "Clear progress bar across form sections",
      "Inline Ask AI shortcut next to unfamiliar immigration terms",
      "Draft saved automatically so you can pause and return anytime",
    ],
    image: "/images/screen-form.webp",
    alt: "Form I-130 guided preparation screen with progress bar and Ask AI button",
  },
  {
    id: "docs",
    tab: "Documents",
    title: "Evidence checklist and PDF export",
    description:
      "Track required supporting records (passport copies, birth and marriage certificates, Form I-864, and 2x2 photographs) and compile them into a PDF package ready to print or submit officially.",
    bullets: [
      "AI Tips highlighting common rejection issues like photo backgrounds",
      "Interactive document completion and upload status rows",
      "Generate PDF Package locally; you review and submit via official USCIS channels",
    ],
    image: "/images/screen-docs.webp",
    alt: "Documents Needed checklist screen with Generate PDF Package button",
  },
  {
    id: "ai",
    tab: "AI Assistant",
    title: "Plain-language answers on USCIS notices",
    description:
      "Ask the built-in AI Assistant what a Request for Evidence means, how response deadlines work, or which documents typically accompany a specific USCIS form.",
    bullets: [
      "Conversational help for USCIS terms, notices, and checklists",
      "Quick clarification on RFE notices and response requirements",
      "Informational guidance only, not legal advice",
    ],
    image: "/images/screen-ai.webp",
    alt: "AI-Assistant conversation explaining Request for Evidence notices",
  },
  {
    id: "guide",
    tab: "Guides",
    title: "Structured USCIS basics and RFE guides",
    description:
      "Read concise reference articles covering how USCIS works, decoding I-797, I-797C, and I-797E notices, spotting scams, and responding to an RFE.",
    bullets: [
      "USCIS Basics and Notices reference section",
      "Dedicated Responding to an RFE topic list",
      "Fast keyword search across built-in articles",
    ],
    image: "/images/screen-guide.webp",
    alt: "Guide tab showing USCIS Basics and RFE articles",
  },
] as const;

export const officialTools = [
  {
    section: "Case Inquiries",
    name: "USCIS e-Request",
    detail:
      "Shortcuts for cases outside normal processing time, missing notices or documents by mail, appointment accommodations, and typographic error corrections.",
  },
  {
    section: "Government Timelines",
    name: "Official Processing Estimates",
    detail:
      "Direct access to government status charts including the Visa Bulletin, USCIS Case Processing Times, and Department of Labor PERM Processing Times.",
  },
  {
    section: "Filing Preparation",
    name: "Filing Fee Calculator",
    detail:
      "Quick link to official USCIS fee calculation references before preparing your filing fee check or money order.",
  },
] as const;

export const guideHighlights = [
  {
    title: "How to Fill Out Form I-130",
    readTime: "5 min read in app",
    noticeCodes: "Form I-130, Form I-864",
    summary:
      "Walks through petitioner details, supporting relationship evidence such as passport copies and marriage certificates, and organizing your printable PDF packet.",
    topic: "Document Preparation",
  },
  {
    title: "What is RFE?",
    readTime: "7 min read in app",
    noticeCodes: "Form I-797, I-797C, I-797E",
    summary:
      "Explains Request for Evidence notices, why USCIS requests additional documentation, what happens if a deadline is missed, and how to assemble a response.",
    topic: "USCIS Notices",
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
  category: "Tracking" | "Documents" | "Official Tools";
};

export const faq: FaqItem[] = [
  {
    category: "Tracking",
    question: "Where do I find my USCIS receipt number?",
    answer:
      "Your 13-character receipt number is printed on your official USCIS receipt notice (Form I-797C). It starts with three letters such as EAC, WAC, LIN, SRC, MSC, or IOE followed by ten digits.",
  },
  {
    category: "Official Tools",
    question: "Is Case Tracker affiliated with USCIS or the U.S. government?",
    answer:
      "No. Case Tracker is an independent iOS application designed to help you track case status updates, prepare form drafts, and organize documents. It is not affiliated with or endorsed by USCIS or the Department of Homeland Security.",
  },
  {
    category: "Documents",
    question: "Can I submit my application directly to USCIS through the app?",
    answer:
      "No. Case Tracker does not integrate with any USCIS filing API. It works as a document preparation client so you can enter your information, check required evidence, and generate a PDF package to review and submit through official USCIS channels.",
  },
  {
    category: "Documents",
    question: "Which immigration forms are supported?",
    answer:
      "Document Preparation covers USCIS forms including Form I-130, Form I-485, Form I-765, Form N-400, Form I-131, and Form I-864. Consular visa applications processed outside USCIS are not included.",
  },
  {
    category: "Official Tools",
    question: "What official resources are linked in Settings?",
    answer:
      "Inside Settings, you can open official government pages for USCIS e-Request inquiries, USCIS Case Processing Times, the Visa Bulletin, Department of Labor PERM Processing Times, and the Filing Fee Calculator.",
  },
  {
    category: "Tracking",
    question: "How can I contact support or report an issue?",
    answer:
      "Send a message to ronjapro@steinapp.click or use the Contact page. Including the screen name and your iPhone model helps us reproduce and resolve issues accurately.",
  },
];

export const supportArticles: FaqItem[] = [
  {
    category: "Tracking",
    question: "My receipt number shows an error when I try to save it",
    answer:
      "Verify that you entered all 13 characters from your Form I-797C notice without extra spaces or hyphens. Standard receipt numbers begin with a three-letter prefix (EAC, WAC, LIN, SRC, MSC, or IOE) followed by ten digits.",
  },
  {
    category: "Tracking",
    question: "Can I track more than one USCIS case at the same time?",
    answer:
      "Yes. Open My Cases to add multiple receipt numbers across different forms (such as Form I-130, Form I-485, and Form I-765) and search them by form code.",
  },
  {
    category: "Documents",
    question: "Are my form drafts saved if I leave midway?",
    answer:
      "Yes. Guided form sections save your draft automatically as you fill out personal information and supporting details, so you can return without re-entering completed fields.",
  },
  {
    category: "Documents",
    question: "What happens after I tap Generate PDF Package?",
    answer:
      "Case Tracker compiles your entered form fields and checked evidence into a PDF document packet on your device for review, printing, or manual submission through official USCIS channels. Nothing is filed via a USCIS API.",
  },
  {
    category: "Documents",
    question: "Which USCIS forms are included in Document Preparation?",
    answer:
      "Preparation workflows are built for USCIS forms including Form I-130, Form I-485, Form I-765, Form N-400, Form I-131, and Form I-864. Consular visas are outside the app's scope.",
  },
  {
    category: "Official Tools",
    question: "How do I open USCIS e-Request, Processing Times, or the Fee Calculator?",
    answer:
      "Tap the Settings gear icon in the top-right corner of the Home or Guide screen to reach official government links for e-Request inquiries, Visa Bulletin, USCIS Case Processing Times, PERM Processing Times, and the Filing Fee Calculator.",
  },
  {
    category: "Official Tools",
    question: "Does the AI Assistant provide official legal advice?",
    answer:
      "No. The AI Assistant and Guide articles provide general informational explanations of USCIS forms, notice codes (I-797, I-797C, I-797E), and document checklists. Consult a licensed immigration attorney for legal advice.",
  },
];
