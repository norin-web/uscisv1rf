export type LegalDocKey = "privacy" | "terms";

export interface LegalDocument {
  key: LegalDocKey;
  title: string;
  lead: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const legalDocs: Record<LegalDocKey, LegalDocument> = {
  privacy: {
    key: "privacy",
    title: "Privacy Policy",
    lead: "The full Privacy Policy document for Case Tracker is currently being finalized and will be published on this page verbatim once provided.",
    sections: [
      {
        heading: "Document publication",
        paragraphs: [
          "This page is reserved for the complete Privacy Policy governing the Case Tracker iOS application.",
          "Until the final legal text is published here, please direct any privacy or data handling inquiries to ronjapro@steinapp.click.",
        ],
      },
    ],
  },
  terms: {
    key: "terms",
    title: "Terms of Use",
    lead: "The full Terms of Use document for Case Tracker is currently being finalized and will be published on this page verbatim once provided.",
    sections: [
      {
        heading: "Document publication",
        paragraphs: [
          "This page is reserved for the complete Terms of Use governing the Case Tracker iOS application.",
          "Until the final legal text is published here, please direct any terms or support inquiries to ronjapro@steinapp.click.",
        ],
      },
    ],
  },
};
