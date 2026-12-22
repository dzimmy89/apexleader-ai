/**
 * What the main AI tools cost, read from each maker's own public pricing page.
 * Rules for every update:
 *  - Copy the price exactly as the maker's page shows it, in US dollars, before tax.
 *  - Set `checkedOn` to the day that page was read. Never carry a date forward.
 *  - When a price changes, add a line to PRICE_CHANGES. Do not delete old lines.
 *  - No opinion on which tool is better, and no promise about savings.
 */
export type ToolPlan = {
  plan: string;
  /** Price per month when paying monthly, as the page words it. */
  monthly: string;
  /** Price when paying yearly, only where the page shows one. */
  yearly?: string;
  forWho: string;
};

export type ToolPricing = {
  tool: string;
  maker: string;
  sourceLabel: string;
  sourceUrl: string;
  /** YYYY-MM-DD the maker's page was read. */
  checkedOn: string;
  plans: readonly ToolPlan[];
};

export const TOOL_PRICES: readonly ToolPricing[] = [
  {
    tool: "Claude",
    maker: "Anthropic",
    sourceLabel: "claude.com/pricing",
    sourceUrl: "https://claude.com/pricing",
    checkedOn: "2026-12-22",
    plans: [
      { plan: "Free", monthly: "$0", forWho: "Trying it on everyday questions, with limited use" },
      { plan: "Pro", monthly: "$20", yearly: "$17 a month ($200 paid up front)", forWho: "Everyday work for one person" },
      { plan: "Max", monthly: "$100", forWho: "All-day work, 5 times the Pro allowance" },
      { plan: "Ultra", monthly: "$200", forWho: "The longest jobs, 10 times the Pro weekly allowance" },
      { plan: "Team, standard seat", monthly: "$25 a seat", yearly: "$20 a seat", forWho: "Teams of 2 to 150" },
      { plan: "Team, premium seat", monthly: "$125 a seat", yearly: "$100 a seat", forWho: "Team members who need 5 times a standard seat" },
    ],
  },
  {
    tool: "ChatGPT",
    maker: "OpenAI",
    sourceLabel: "learn.chatgpt.com/docs/pricing",
    sourceUrl: "https://learn.chatgpt.com/docs/pricing",
    checkedOn: "2026-12-22",
    plans: [
      { plan: "Free", monthly: "$0", forWho: "Everyday tasks, with limits" },
      { plan: "Go", monthly: "$8", forWho: "More messages, uploads and images" },
      { plan: "Plus", monthly: "$20", forWho: "Everyday work for one person" },
      { plan: "Pro", monthly: "From $100 (tiers at $100, $200 and $500)", forWho: "The heaviest use" },
      { plan: "Business", monthly: "$25 a user", yearly: "$20 a user, 2 users or more", forWho: "Small teams" },
    ],
  },
  {
    tool: "Gemini",
    maker: "Google",
    sourceLabel: "gemini.google/subscriptions",
    sourceUrl: "https://gemini.google/subscriptions/",
    checkedOn: "2026-12-04",
    plans: [
      { plan: "Free", monthly: "$0", forWho: "Everyday help with a Google account" },
      { plan: "Google AI Plus", monthly: "$4.99", forWho: "More use than Free" },
      { plan: "Google AI Pro", monthly: "$19.99", forWho: "Everyday work for one person" },
      { plan: "Google AI Ultra", monthly: "From $99.99 ($199.99 for the highest tier)", forWho: "The heaviest use" },
      { plan: "Gemini with Google Workspace", monthly: "From $14 a seat", forWho: "Small businesses that work in Google Workspace" },
    ],
  },
  {
    tool: "Grok",
    maker: "SpaceXAI",
    sourceLabel: "grok.com/pricing",
    sourceUrl: "https://grok.com/pricing",
    checkedOn: "2026-12-22",
    plans: [
      { plan: "Free", monthly: "$0", forWho: "Limited chat and build requests" },
      { plan: "Plus", monthly: "$8", forWho: "A shared allowance across chat, build and the API" },
      { plan: "Premium", monthly: "$30", forWho: "4 times the Plus allowance, with Grok Bot" },
      { plan: "Super", monthly: "$100", forWho: "15 times the Plus allowance" },
      { plan: "Ultra", monthly: "$200", forWho: "50 times the Plus allowance" },
    ],
  },
  {
    tool: "GitHub",
    maker: "GitHub",
    sourceLabel: "github.com/pricing",
    sourceUrl: "https://github.com/pricing",
    checkedOn: "2026-12-06",
    plans: [
      { plan: "Free", monthly: "$0", forWho: "One person or a small team starting out" },
      { plan: "Team", monthly: "$4 a user", forWho: "Teams that work on code together" },
      { plan: "Enterprise", monthly: "$21 a user", forWho: "Large companies" },
    ],
  },
];

/** Newest first. The first edition has no changes to report. */
export const PRICE_CHANGES: readonly { on: string; change: string }[] = [];

export const PRICES_FIRST_PUBLISHED = "2026-12-22";
