---
module: 1
lesson_number: 5
course: ai-sales
template: v2
checked: 2026-12
---

# Lesson 5: Proposals That Update Themselves

:::video
id: sales-l5-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l5-overview.mp4
captions: /learn/video/ai-sales/sales-l5-overview.vtt
poster: /learn/video/ai-sales/sales-l5-overview.jpg
transcript: Founders rewrite every proposal from scratch, then forget to update the old ones when prices change. This is AI Sales, lesson five: proposals that update themselves. In this lesson: separate the template from the facts, draft and pressure-test with Claude, let a Dot keep drafts current, freeze before you send, and learn from your proposals. A proposal is a template plus a few facts: the client's situation, your offer and your price. Keep the facts in one sheet called Offer facts, with tabs for packages, terms, proof and clients. Claude fills the template from your call notes, then critiques it as a skeptical buyer would. An OpenAI Dot checks every draft each morning against the sheet. And when a proposal is ready, you freeze it as a dated PDF, and send it yourself. The client keeps the version they saw. First, the facts sheet.
:::

:::key-concept
A proposal is a template plus a few facts: the client's situation, your offer, your price. Keep those facts in one source of truth, let Claude write and pressure-test the words, and let an OpenAI Dot keep a live proposal Page in ChatGPT Space current as the facts change. The moment you send, you freeze a dated copy. Nothing goes to a client without your click.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 5 of 9
title: From a lost evening per proposal to 20 minutes and current prices
alt: Founders rewrite every proposal and forget to update old ones when prices change. The lesson splits proposals into a template and one facts sheet, has Claude draft and play a skeptical buyer, lets an OpenAI Dot keep drafts current and freezes a dated PDF before sending. The next proposal takes about 20 minutes, on current pricing.
start:
  title: An evening per proposal
  text: Rewritten from scratch. Old drafts keep stale prices.
steps:
  - title: Template plus facts
    text: One Offer facts sheet, four tabs
  - title: Draft and pressure-test
    text: Claude writes, then plays skeptic
  - title: Drafts stay current, sent ones freeze
    text: A Dot updates drafts only
end:
  big: 20 min
  text: For the next proposal. Every open draft reflects today's pricing.
source: AI Sales, Lesson 5
:::

## What you'll be able to do

- Split your proposal into a reusable template and a short list of live facts
- Use Claude to draft and critique a proposal from your call notes
- Set up an OpenAI Dot to keep a draft proposal Page current from your pricing sheet and CRM
- Freeze, approve and send a version without the risk of it changing after the client sees it

## Why this matters

Founders rewrite every proposal from scratch, then forget to update the old ones when prices or packages change. The result: inconsistent offers, stale numbers, and an evening lost every time a deal gets close. A template with live inputs means the next proposal takes 20 minutes, and every open draft reflects your current pricing.

## Step 1: Separate the template from the facts

Make a Google Sheet called "Offer facts." It's the single source of truth that every proposal reads from:

| Tab | Contents |
|---|---|
| Packages | Package name, what's included, monthly price, setup fee |
| Terms | Payment terms, deposit, cancellation notice, what's out of scope |
| Proof | Short results or testimonials you have permission to use, with the client's approval date |
| Clients | One row per open deal: name, contact, needs from the call, chosen package, proposal status |

Then write a proposal template with placeholders. Ask Claude to help:

```text
I sell monthly bookkeeping to independent food trucks.
Write a one-page proposal template with these sections:
1. What we heard (their situation in their words)
2. What you'll get (the package)
3. Price and terms
4. Why us (one proof point)
5. Next step (sign by date, start date)
Use placeholders in [brackets] that match these columns in my sheet: [Client name], [Contact], [Needs from call], [Package], [Monthly price], [Setup fee], [Payment terms], [Deposit], [Proof point], [Start date].
Plain language, under 450 words, no hype.
```

The rule for proof: only use results and quotes you can document and have permission to share. Claude will happily write "clients save 10 hours a month." Don't let it, unless that's true and you can show it.

:::figure
id: facts
kind: org
track: sales
eyebrow: Step 1 · Template plus facts
title: One facts sheet fills every proposal
alt: A Google Sheet called Offer facts is the single source of truth with four tabs. Packages holds what is included, monthly price and setup fee. Terms holds payment terms, deposit, cancellation and out of scope. Proof holds results and quotes you have permission to use, with the approval date. Clients holds one row per open deal. Their columns fill the bracketed placeholders in a five-section template.
top:
  title: Offer facts sheet
  text: Fills the [brackets] in a five-section template under 450 words
  icon: sheet
nodes:
  - role: Tab
    name: Packages
    text: What's included, monthly price, setup fee
  - role: Tab
    name: Terms
    text: Payment terms, deposit, cancellation, out of scope
  - role: Tab
    name: Proof
    text: Results and quotes, with the client's approval date
    gate: Permission only
    tone: signal
  - role: Tab
    name: Clients
    text: One row per open deal, needs from the call, status
takeaway: '"Clients save 10 hours a month" stays out unless it is true and you can show it.'
source: Lesson 5, Step 1
:::

## Step 2: Draft and pressure-test with Claude

After a call (Lesson 4), give Claude the notes, the template and the Offer facts row:

```text
Here are my call notes with Dana at Smoke and Salt Tacos, my proposal template, and their row from my Offer facts sheet.
Fill in the template. Use Dana's own words in "What we heard".
Then, as a skeptical truck owner, list the three biggest reasons Dana might not sign and suggest one sentence I could add to address each. Don't add any claims that aren't in my facts sheet.
```

You get a draft and a short critique. Make the edits you agree with. This is judgment work, and Claude is good at it.

:::figure
id: skeptic
kind: flow
track: sales
eyebrow: Step 2 · Draft and pressure-test
title: Claude writes it, then argues against it
alt: Give Claude your call notes, the template and the client's Offer facts row. It fills the template using the client's own words in What we heard, then plays a skeptical truck owner and lists the three biggest reasons they might not sign, with one sentence to address each. It adds no claim that is not in your facts sheet. You keep the edits you agree with.
steps:
  - title: Notes, template, facts row
    text: From the call in Lesson 4
    icon: files
  - title: Fill the template
    text: Their words in "What we heard"
    icon: pencil
  - title: Play the skeptic
    text: Three reasons they might not sign
    icon: shield-alert
  - title: You edit
    text: Keep what you agree with. No new claims.
    icon: user-check
    who: you
source: Lesson 5, Step 2
:::

:::video
id: sales-l5-draft
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l5-draft.mp4
captions: /learn/video/ai-sales/sales-l5-draft.vtt
poster: /learn/video/ai-sales/sales-l5-draft.jpg
transcript: After the call, hand Claude three things: your notes, your template, and the client's row from Offer facts. Ask it to fill the template, using the client's own words in the what we heard section. Then ask for the hard part. As a skeptical buyer, list the three biggest reasons this client might not sign, and suggest one sentence to address each. Don't add any claims that aren't in the sheet. You get a draft and a short critique. Make the edits you agree with. This is judgment work, and Claude is good at it. One rule for proof: only use results and quotes you can document, and have permission to share. Claude will happily write clients save ten hours a month. Don't let it, unless you can show where that number came from. Highlight every number in the draft, and trace each one back to your facts sheet. Next: keeping drafts current on their own.
:::

## Step 3: Let a Dot keep drafts current

Here's the "updates itself" part. OpenAI launched Dots and ChatGPT Space on September 29, 2026. As of October 2026:

- **Dots** are always-on agents in ChatGPT, each with its own cloud computer and browser. The first Dot is included with ChatGPT Pro and Business, and since December 2, 2026 it is rolling out to ChatGPT Plus too. Dots connect to apps through OpenAI's plugin ecosystem, and you can message them in ChatGPT, Slack or Microsoft Teams.
- **ChatGPT Space** is a shared workspace (replacing the Library for Pro, Business and Enterprise users) that holds Pages, files, presentations and spreadsheets. Pages can stay synced with connected tools, and you can tell ChatGPT or a Dot which sources to check, which parts of a Page to update, and how often.
- **Controls.** You choose which apps a Dot can reach. Custom Rules let you allow an action, require approval, or prohibit it. An Activity View shows what it did in the background.

Create a Page in Space for each open proposal from your template. Then give your Dot the job:

```text
You maintain my draft proposals in Space.
Sources: my Google Sheet "Offer facts" (Packages, Terms, Proof, Clients tabs). Read only.
Each morning:
1. For every Page tagged "Proposal - Draft", check that the package details, price, terms and proof point match the current Offer facts sheet. Update any that don't, and add a dated line at the bottom: "Updated: price changed from X to Y."
2. Never touch Pages tagged "Proposal - Sent".
3. Never share a Page, change sharing settings, or send anything to a client.
4. Post a short summary in this chat: which drafts changed and why.
```

Then set Custom Rules: **prohibit** sharing Pages or sending messages outside the business, and **require approval** for anything else that leaves ChatGPT. If you use Claude for this instead, Cowork can do the same job on Word or Google documents in a connected folder as a scheduled task.

:::figure
id: rules
kind: table
track: sales
eyebrow: Step 3 · Dot permissions
title: What the proposal Dot may do
alt: The proposal Dot reads the Offer facts sheet, read only. It updates Pages tagged Proposal Draft each morning to match the facts, adding a dated line for each change. It never touches Pages tagged Proposal Sent. Custom Rules prohibit sharing Pages or sending anything outside the business, and require approval for anything else that leaves ChatGPT.
columns: Action | Rule
rows:
  - Read the Offer facts sheet | Allow, read only
  - 'Update Pages tagged "Proposal - Draft" | Allow, with a dated change line'
  - 'Touch Pages tagged "Proposal - Sent" | Never'
  - Share a Page or change sharing | Prohibit
  - Send anything to a client | Prohibit
  - Anything else that leaves ChatGPT | Require approval
highlight: Touch Pages
takeaway: Keep your margin and walk-away price in the facts sheet, never on a Page.
source: Lesson 5, Step 3
asof: October 2026
:::

:::warning
Space Pages have their own sharing. OpenAI notes that anything copied onto a Page is visible to everyone who can open it, while sharing a Page doesn't expose your private chats or memory. Keep one Page per client, never paste another client's details into it, and keep internal notes (your margin, your walk-away price) in the facts sheet, not on the Page.
:::

## Step 4: Freeze before you send

A proposal that changes after the client reads it is a problem: they see one price, sign another. So when a draft is ready:

1. Read the whole Page yourself. Check every number against the facts sheet.
2. Export or print it to PDF named `Proposal_SmokeAndSalt_2026-10-23_v1.pdf`.
3. Change the Page tag to "Proposal - Sent" so the Dot stops updating it.
4. Send the PDF (or an e-signature request) from your own email. You click send.
5. Update the Clients tab: status Sent, date sent. Your CRM Keeper (Lesson 3) will pick it up.

If prices change later, the client keeps the price in the version you sent until you decide otherwise. If you want to send an updated version, make a v2 and say what changed in your email.

Signing contracts is yours too. Even agents that can operate e-signature tools are built to ask first: Claude Duet, for example, asks for approval before signing a document. Keep it that way.

:::figure
id: freeze
kind: flow
track: sales
eyebrow: Step 4 · Freeze before you send
title: The client signs what they read
alt: When a draft is ready, read the whole Page and check every number against the facts sheet, export a dated version 1 PDF, change the tag to Proposal Sent so the Dot stops updating it, send the PDF or e-signature request from your own email, and set the Clients row to Sent with the date. Price changes later need a v2 and a note on what changed.
steps:
  - title: Check every number
    text: Against the facts sheet
    icon: list-checks
    who: you
  - title: Export a dated PDF
    text: Proposal_SmokeAndSalt_2026-10-23_v1.pdf
    icon: file-down
  - title: Tag it Sent
    text: The Dot stops updating it
    icon: lock
  - title: Send it yourself
    text: Your email, your click, your signature
    icon: send
    who: you
  - title: Update Clients
    text: Status Sent, date sent
    icon: sheet
takeaway: Prices changed after sending? Make a v2 and say what changed. The client keeps the sent price until you decide.
source: Lesson 5, Step 4
:::

:::video
id: sales-l5-freeze
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l5-freeze.mp4
captions: /learn/video/ai-sales/sales-l5-freeze.vtt
poster: /learn/video/ai-sales/sales-l5-freeze.jpg
transcript: A proposal that changes after the client reads it is a problem. They see one price, and sign another. So freeze it before you send. First, read the whole draft yourself, and check every number against the facts sheet. Second, export it to a PDF with the client's name, the date, and version one. Third, retag the draft as sent, so the Dot stops updating it. The Dot's rules already say: never touch a page tagged sent. Fourth, send the PDF, or an e-signature request, from your own email. You click send. And fifth, update the clients tab: status sent, and the date. Your CRM Keeper picks it up from there. If prices change later, the client keeps the price in the version you sent, until you decide otherwise. If you send a new version, make it version two, and say what changed. And signing is yours too. In the exercise, you'll send version one.
:::

## Step 5: Use proposals to improve your offer

Once a month, ask Claude to review your proposals and outcomes:

```text
Here are my last 8 proposals and whether each was Won, Lost or No reply (with the reason if I know it).
What patterns do you see in package choice, price, and the "What we heard" section between won and lost deals?
Suggest one change to my packages and one change to my template. Keep it to 6 bullet points.
```

Update the facts sheet, and the Dot rolls the change into every open draft by morning.

:::try-it
Write your Offer facts "Packages" tab right now with one package: name, three things included, monthly price. That one row is the start of every proposal you'll send.
:::

:::checkpoint
Q: You raise your monthly price in the Offer facts sheet. A proposal you sent last week is still waiting for a signature. What should happen to it?
- [ ] The Dot updates it automatically so it shows the new price
- [x] Nothing: it's tagged Sent and frozen as a PDF; you decide separately whether to honor the old price
- [ ] The Dot emails the client the new price
Why: Sent proposals are frozen so the client signs what they read. Only drafts update automatically, and nothing reaches a client without your click.
:::

:::takeaways
- Proposals are a template plus a facts sheet; keep the facts in one place
- Claude drafts from call notes and plays skeptical buyer before you send
- An OpenAI Dot keeps draft Pages in ChatGPT Space matched to your facts, with Custom Rules blocking sharing and sending
- Freeze a dated PDF before sending; you send and you sign
:::

## Go deeper

- [OpenAI launches Dots and ChatGPT Space (VentureBeat)](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams) - plans, Custom Rules, Pages that stay synced
- [OpenAI launches Dots (TechCrunch)](https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/) - launch details and availability
- [Claude Cowork overview](https://claude.com/cowork) - the Claude alternative for scheduled document updates
- [Anthropic launches Claude Duet (MacRumors)](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) - approval before signing or sending
