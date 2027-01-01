import bookkeepingPrompts from "./bookkeeping-prompts.json";
import claudePrompts from "./claude-prompts.json";

/**
 * Free companion pages for the From AI To Business books on Amazon. Each book
 * prints the address /books/<slug>, so a slug can never change once its book
 * is on sale. The pages ask for no email.
 *
 * The *-prompts.json files and public/books/*-worksheets.pdf are copied from
 * the book manuscripts. Correct the book first, then copy it here.
 */
export type BookPrompt = { title: string; note: string; text: string; label?: string };
export type BookChapter = { chapter: number; title: string; prompts: BookPrompt[] };
export type BookLink = { label: string; url: string };

export type Book = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  /** The day the book's prices, plans and menus were last checked. */
  checkedOn: string;
  worksheets: { file: string; label: string };
  /** Corrections and tool changes since the book was printed, newest first. */
  updates: { on: string; text: string }[];
  links: { group: string; items: BookLink[] }[];
  chapters: BookChapter[];
  taxNote?: string;
};

const CLAUDE_HELP = "https://support.claude.com/en/articles/";

export const BOOKS: Book[] = [
  {
    slug: "claude",
    number: 1,
    title: "Claude for Small Business Owners",
    subtitle: "Every prompt and worksheet from the book, ready to copy and print.",
    checkedOn: "2026-12-31",
    worksheets: { file: "/books/claude-worksheets.pdf", label: "All 14 worksheets (PDF)" },
    updates: [],
    links: [
      {
        group: "Claude",
        items: [
          { label: "Plans and prices", url: "https://claude.com/pricing" },
          { label: "Memory and chat search", url: `${CLAUDE_HELP}11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context` },
          { label: "Projects", url: `${CLAUDE_HELP}9517075-what-are-projects` },
          { label: "Connectors", url: `${CLAUDE_HELP}11176164-use-connectors-to-extend-claude-s-capabilities` },
          { label: "Skills", url: `${CLAUDE_HELP}12512180-use-skills-in-claude` },
          { label: "Artifacts", url: `${CLAUDE_HELP}17153992-what-are-artifacts-and-how-do-i-use-them` },
          { label: "Working in your folders", url: `${CLAUDE_HELP}13345190-get-started-with-claude-cowork` },
          { label: "Scheduled tasks", url: `${CLAUDE_HELP}13854387-schedule-recurring-tasks-in-claude-cowork` },
        ],
      },
      { group: "Google", items: [{ label: "Gemini plans", url: "https://gemini.google/subscriptions/" }] },
    ],
    chapters: claudePrompts,
  },
  {
    slug: "bookkeeping",
    number: 2,
    title: "AI Bookkeeping for Small Business",
    subtitle: "Every prompt, worksheet and checklist from the book, ready to copy and print.",
    checkedOn: "2026-12-31",
    worksheets: { file: "/books/bookkeeping-worksheets.pdf", label: "All 10 worksheets and the tax season checklist (PDF)" },
    updates: [],
    links: [
      {
        group: "Bookkeeping apps",
        items: [
          { label: "QuickBooks plans and prices", url: "https://quickbooks.intuit.com/pricing/" },
          { label: "QuickBooks feature updates", url: "https://quickbooks.intuit.com/r/product-update/latest-quickbooks-feature-updates-since-summer-2025/" },
          { label: "Wave plans and prices", url: "https://www.waveapps.com/pricing" },
          { label: "Wave invoice reminders", url: "https://support.waveapps.com/hc/en-us/articles/208621676" },
        ],
      },
      {
        group: "AI tools",
        items: [
          { label: "Claude plans and prices", url: "https://claude.com/pricing" },
          { label: "Claude: working in your folders", url: `${CLAUDE_HELP}13345190-get-started-with-claude-cowork` },
          { label: "Claude: scheduled tasks", url: `${CLAUDE_HELP}13854387-schedule-recurring-tasks-in-claude-cowork` },
          { label: "Gemini in Google Sheets", url: "https://support.google.com/docs/answer/14356410" },
          { label: "Grok Bot approvals and security", url: "https://docs.grok.com/grok-bot/approvals-security-and-privacy" },
        ],
      },
      {
        group: "IRS",
        items: [
          { label: "Schedule C (PDF)", url: "https://www.irs.gov/pub/irs-pdf/f1040sc.pdf" },
          { label: "Schedule C instructions", url: "https://www.irs.gov/instructions/i1040sc" },
          { label: "Estimated tax dates", url: "https://www.irs.gov/faqs/estimated-tax/individuals/individuals-2" },
          { label: "How long to keep records", url: "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" },
        ],
      },
    ],
    chapters: bookkeepingPrompts,
    taxNote: "This page is general information, not tax advice. Check every tax date, form and amount with your accountant or on IRS.gov.",
  },
];

export function getBook(slug: string): Book | undefined {
  return BOOKS.find((b) => b.slug === slug);
}
