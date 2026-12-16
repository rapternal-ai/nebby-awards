export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqCategory {
  title: string;
  entries: FaqEntry[];
}

// Answers must be reviewed and approved before replacing these placeholders.
export const faqCategories: FaqCategory[] = [
  {
    title: "General Information",
    entries: [
      {
        question: "What are the Nebby Awards?",
        answer: "Placeholder — an approved overview of the Nebby Awards is coming soon.",
      },
      {
        question: "When do the Nebby Awards take place?",
        answer: "Placeholder — an approved answer about award dates is coming soon.",
      },
    ],
  },
  {
    title: "Eligibility",
    entries: [
      {
        question: "Who is eligible for a Nebby Award?",
        answer: "Placeholder — approved eligibility information is coming soon.",
      },
      {
        question: "Who can submit a nomination?",
        answer: "Placeholder — an approved answer about nominator eligibility is coming soon.",
      },
    ],
  },
  {
    title: "Submissions and Nominations",
    entries: [
      {
        question: "How do I submit a nomination?",
        answer: "Placeholder — approved nomination instructions are coming soon.",
      },
      {
        question: "What information should a nomination include?",
        answer: "Placeholder — approved submission requirements are coming soon.",
      },
    ],
  },
  {
    title: "Judging and Selection",
    entries: [
      {
        question: "How are nominations evaluated?",
        answer: "Placeholder — an approved answer about evaluation is coming soon.",
      },
      {
        question: "How are winners selected?",
        answer: "Placeholder — an approved answer about the selection process is coming soon.",
      },
    ],
  },
  {
    title: "Winners and Recognition",
    entries: [
      {
        question: "How are winners notified?",
        answer: "Placeholder — an approved answer about winner notification is coming soon.",
      },
      {
        question: "How are winners recognized?",
        answer: "Placeholder — approved information about recognition is coming soon.",
      },
    ],
  },
];
