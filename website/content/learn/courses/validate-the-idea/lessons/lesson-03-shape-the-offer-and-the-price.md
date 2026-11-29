---
module: 1
lesson_number: 3
course: validate-the-idea
template: v2
---

# Lesson 3: Shape the Offer and the Price

:::key-concept
An offer is a specific promise to a specific customer: what they get, what changes for them, what it costs and what happens next. Build it from your interview evidence, price it against the customer's alternatives and the value of the outcome, then test it by asking for a real commitment before you build.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Validate the Idea · Lesson 3 of 4
title: From interview notes to an offer someone pays for
alt: Founders tend to underprice and overbuild. The lesson builds a one-paragraph offer from interview evidence in the customer's own words, sets a price with three anchors, alternatives, value and your cost floor, keeps tiers simple, and tests the offer with a pre-sale or letter of intent against a pass bar you write down first. AI drafts and argues the customer's side, you decide.
start:
  title: Interview notes
  text: And the urge to overbuild.
steps:
  - title: Build the offer
    text: In their words
  - title: Three price anchors
    text: Alternatives, value, floor
  - title: Ask for a commitment
    text: Against a pass bar
end:
  big: Pre-sold
  text: Money or a signed letter before you build.
source: Validate the Idea, Lesson 3
:::

## What you'll be able to do

- Write a one-paragraph offer built from your interview evidence
- Set a price using three anchors: alternatives, value and your own costs
- Design simple tiers without overcomplicating your first product
- Test the offer with a pre-sale or a letter of intent before building

## Why this matters

Founders tend to underprice and overbuild. You spend weeks on features nobody asked for, then charge too little to stay in business. A clear offer fixes both. It narrows what you build to what customers said they need, and it makes the price feel obvious because it's tied to an outcome they care about. AI is a good sparring partner here: it can draft options fast and argue the customer's side. The decision stays yours.

## Build the offer from evidence

Go back to your interview synthesis. Your offer should use the customer's own words for the pain and the outcome. Use this structure:

| Part | Rolling Ledger example |
|---|---|
| Who it's for | Independent food trucks with 1 to 5 staff |
| The problem, in their words | "I do my books at midnight once a quarter and dread tax season" |
| The outcome | Books done every month, tax-ready, without touching a spreadsheet |
| What they get | Monthly reconciliation, a one-page monthly report, a year-end package for their accountant |
| What they do | Connect bank and booking app once, answer a few questions a month |
| What it's not | Not tax filing, not payroll |
| Proof or risk reversal | First month free if the books aren't done by the 10th |

Ask AI to draft from your actual notes, not from its imagination:

```text
Here is my interview synthesis: [paste].
Draft three versions of a one-paragraph offer for this customer.
Each must: use at least one phrase customers actually said, name a concrete outcome, say what's included and what isn't.
Version A: simplest possible. Version B: premium. Version C: one I probably haven't considered.
```

Pick one. Cut anything customers didn't ask for.

:::figure
id: offer
kind: cards
eyebrow: Build the offer from evidence
title: Rolling Ledger's offer, part by part
alt: Rolling Ledger's offer is for independent food trucks with 1 to 5 staff. The problem, in their words, is doing books at midnight once a quarter and dreading tax season. The outcome is books done every month, tax-ready. They get monthly reconciliation, a one-page report and a year-end package. It is not tax filing or payroll. First month free if books aren't done by the 10th.
items:
  - title: Who
    text: Independent food trucks, 1 to 5 staff.
    icon: truck
  - title: Their words
    text: '"I do my books at midnight once a quarter."'
    icon: quote
    key: true
  - title: Outcome
    text: Books done monthly, tax-ready.
    icon: circle-check
  - title: What they get
    text: Reconciliation, a one-page report, a year-end package.
    icon: package
  - title: What it's not
    text: Not tax filing, not payroll.
    icon: ban
  - title: Risk reversal
    text: First month free if not done by the 10th.
    icon: shield-check
source: Lesson 3, Rolling Ledger example
:::

## Price with three anchors

There's no perfect formula, but three anchors keep you honest.

1. **Alternatives.** What does the customer use now, and what does it cost? From your research and interviews: software subscriptions, a general bookkeeper, their own evenings. Your price sits in relation to these.
2. **Value.** What's the outcome worth to them? Hours saved times what their time is worth, fees or penalties avoided, stress gone before tax season. Price as a fraction of that value.
3. **Your floor.** Your hours, tools and costs per customer, plus a margin. If the price is below this, the offer doesn't work no matter how much they want it.

```text
Help me price this offer: [paste offer].
Alternatives and their costs: [paste from your research table].
What interviewees said about time and money spent: [paste].
My delivery time per customer per month: about [X] hours; tools cost about [Y] per customer.
Give me a floor price, a value-based ceiling and a recommended launch price.
Show your reasoning step by step and list which inputs are weakest.
Then argue against your recommended price as a skeptical customer would.
```

Watch for the AI's bias toward cheap prices. If your interviews showed people already pay a bookkeeper, you can usually charge in that range or above for a specialist.

:::figure
id: price
kind: compare
eyebrow: Price with three anchors
title: Between your floor and the value ceiling
alt: Your price sits between two limits. The floor is your hours, tools and cost per customer plus a margin, and any price below it fails however much customers want it. The ceiling is a fraction of the outcome's value, hours saved, fees avoided and tax-season stress gone. Alternatives like software, a general bookkeeper or their own evenings set where you sit between them. Watch the AI's bias toward cheap.
before:
  label: Your floor
  title: Below this, it doesn't work
  items:
    - Your hours per customer
    - Tools and costs, plus margin
after:
  label: The value ceiling
  title: A fraction of what it's worth
  items:
    - Hours saved, fees avoided
    - Alternatives' prices as a guide
    - Specialists charge bookkeeper rates or above
takeaway: AI leans cheap. If they already pay a bookkeeper, charge in that range.
source: Lesson 3, Price with three anchors
:::

Tax treatment of what you sell (sales tax, VAT) varies by place and product. That's general information; check with an accountant before you publish prices.

## Keep tiers simple

Three tiers is a common pattern because many buyers pick the middle one. For a first offer, two or three is plenty:

- **Starter:** the core outcome, nothing extra.
- **Standard:** core plus the most-requested extra from interviews. This is the one you want most people to buy.
- **Cleanup or premium:** a one-time or higher-touch option for people who are behind or want more.

Every tier should map to something customers asked for. If you can't point to an interview quote for a feature, leave it out.

:::figure
id: tiers
kind: cards
eyebrow: Keep tiers simple
title: Two or three tiers, each tied to an interview quote
alt: Keep a first offer to two or three tiers. Starter is the core outcome and nothing extra. Standard adds the most-requested extra from interviews and is the one you want most people to buy. Cleanup or premium is a one-time or higher-touch option for people who are behind. If you can't point to an interview quote for a feature, leave it out.
items:
  - title: Starter
    text: The core outcome, nothing extra.
    icon: circle
  - title: Standard
    tag: Most people
    text: Core plus the most-requested extra.
    icon: circle-dot
    key: true
  - title: Cleanup or premium
    text: For people who are behind.
    icon: sparkles
source: Lesson 3, Keep tiers simple
:::

## Test it before you build

Interviews tell you about the problem. Only a real ask tells you about the offer. Pick one test:

- **Pre-sale.** Offer the first 5 founding customers a discount for paying now, with a full refund if you don't deliver by a date.
- **Letter of intent.** For bigger B2B deals, a short signed note that says they intend to buy at a stated price when it's ready.
- **Waitlist with a deposit.** A small refundable deposit beats an email address.
- **Concierge pilot.** Deliver the outcome by hand for one or two customers before you automate anything.

Go back to the most interested people from your interviews first. Let AI draft the message, then you edit and send it yourself:

```text
Write a short follow-up email to a food truck owner I interviewed last week.
Thank her, remind her of the problem she described ([quote]).
Offer to be one of 5 founding customers: [offer], [price], founding discount [X], full refund if not delivered by [date].
One clear call to action: reply "in" or book a 15-minute call. No pressure language.
```

Set a pass bar before you send, for example: "At least 3 of 10 say yes with money or a signed letter." Write it down so you can't move the goalposts later.

:::figure
id: tests
kind: table
eyebrow: Test it before you build
title: Four ways to ask for a real commitment
alt: Four ways to test an offer before building. A pre-sale offers the first five founding customers a discount to pay now with a full refund. A letter of intent suits bigger B2B deals. A small refundable deposit on a waitlist beats an email address. A concierge pilot delivers the outcome by hand for one or two customers. Set a pass bar first, like 3 of 10 saying yes with money.
columns: Test | Best for
rows:
  - Pre-sale, founding discount | Most first offers
  - Letter of intent | Bigger B2B deals
  - Waitlist with a deposit | When delivery is months off
  - Concierge pilot | Proving delivery by hand
takeaway: 'Write the pass bar first: "3 of 10 say yes with money."'
source: Lesson 3, Test it before you build
:::

:::try-it
Write your offer in one sentence: "For [who], who [problem in their words], I [outcome] for [price], unlike [main alternative]." Then ask an AI chat to play a skeptical customer and give you their three toughest objections.
:::

:::warning
Taking money before you deliver is a promise. Use a payment link you control, state the delivery date and refund terms clearly, and keep the founding-customer list small enough that you can deliver by hand. Never let an AI agent send offers or take payments on your behalf without your review.
:::

:::checkpoint
Q: Ten interviewees loved your offer. You asked for a small refundable deposit and nobody paid. What does that tell you?
- [ ] The offer is validated; the deposit was just bad timing
- [x] The offer, price or audience isn't right yet; dig into why before you build
- [ ] Drop the price to zero and try again
Why: Commitments are the real test. Praise without payment usually means the problem isn't urgent enough or the offer doesn't fit yet.
:::

:::takeaways
- Build the offer from interview evidence, using the customer's own words.
- Price with three anchors: alternatives, value and your cost floor.
- Keep tiers simple and tie every feature to something customers asked for.
- Validate the offer with a real commitment, against a pass bar you set in advance.
:::

## Go deeper

- [Google AI plans](https://gemini.google/subscriptions/) - see how a large vendor structures free, mid and premium tiers
- [Manage your tasks and workflows in Gemini Apps](https://support.google.com/gemini/answer/17094507) - why an agent should ask before sending or buying, from Google's own safety notes
