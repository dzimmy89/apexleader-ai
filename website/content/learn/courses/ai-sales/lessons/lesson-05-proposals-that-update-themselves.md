---
module: 1
lesson_number: 5
course: ai-sales
template: v3
checked: 2026-12
needs: ai-sales/4
pairs: ai-marketing/4, ai-accounting/3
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
A proposal is a template plus a few facts: the client's situation, your offer and your price. Keep those facts in one sheet. Let Claude write the words and argue against them. Later, an always-on helper can keep your open drafts in step with the sheet. When you send, you freeze a dated copy. Nothing goes to a client without your click.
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
- Use Claude to draft and test a proposal from your call notes
- Keep open drafts current when your prices change
- Freeze, approve and send a version that cannot change after the client sees it

## Before you start

You need:

- Notes from one real or practice sales call, from Lesson 4
- Claude and Google Sheets
- About 40 minutes

## Why this matters

Owners rewrite every proposal from scratch. Then they forget to update the old ones when a price or a package changes. The result is offers that do not match, stale numbers and an evening lost each time a deal gets close.

With a template and one facts sheet, the next proposal takes 20 minutes.

## Step 1: Separate the template from the facts

1. Make a Google Sheet called "Offer facts". Give it four tabs.

| Tab | Contents |
|---|---|
| Packages | Package name, what's included, monthly price, setup fee |
| Terms | Payment terms, deposit, cancellation notice, what's out of scope |
| Proof | Short results or testimonials you have permission to use, with the client's approval date |
| Clients | One row per open deal: name, contact, needs from the call, chosen package, proposal status |

2. Fill in at least one package and your terms.
3. Ask Claude for a template. Change the first line to your own business.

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

You should see a one-page template with blanks in square brackets.

A rule for proof: use only results and quotes you can show and have leave to share. Claude will gladly write "clients save 10 hours a month". Do not let it, unless it is true.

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

## Step 2: Draft and test with Claude

Paste your call notes, the template and the client's row from the facts sheet. Then:

```text
Here are my call notes with Dana at Smoke and Salt Tacos, my proposal template, and their row from my Offer facts sheet.
Fill in the template. Use Dana's own words in "What we heard".
Then, as a skeptical truck owner, list the three biggest reasons Dana might not sign and suggest one sentence I could add to address each. Don't add any claims that aren't in my facts sheet.
```

You should see a filled-in proposal and three reasons the client might say no, each with a sentence to add.

Make the edits you agree with. Save the result as a Google Doc named for the client, with "Draft" in the name.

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

## Step 3: Keep drafts current

When a price changes, change it in the facts sheet first. Then bring your open drafts up to date.

**By hand.** Paste a draft and the new facts into Claude. Say: "Update this draft to match the facts sheet. List each change."

**With an always-on helper.** An OpenAI Dot, or a scheduled Claude job, can do this every morning. Give it this job:

```text
You maintain my draft proposals in Space.
Sources: my Google Sheet "Offer facts" (Packages, Terms, Proof, Clients tabs). Read only.
Each morning:
1. For every Page tagged "Proposal - Draft", check that the package details, price, terms and proof point match the current Offer facts sheet. Update any that don't, and add a dated line at the bottom: "Updated: price changed from X to Y."
2. Never touch Pages tagged "Proposal - Sent".
3. Never share a Page, change sharing settings, or send anything to a client.
4. Post a short summary in this chat: which drafts changed and why.
```

With a Dot, also set two Custom Rules in Settings. Forbid sharing or sending anything outside the business. Require approval for anything else that leaves ChatGPT.

You should get a short note each morning that says which drafts changed and why.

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
Keep one document per client. Never paste another client's details into it. Keep private notes, such as your margin and your lowest price, in the facts sheet and not in the proposal. Anyone who can open a shared document can read all of it.
:::

## Step 4: Freeze before you send

A proposal that changes after the client reads it is a problem. They see one price and sign another. When a draft is ready:

1. Read the whole thing yourself. Check every number against the facts sheet.
2. Save it as a PDF with the client and the date in the name, such as `Proposal_SmokeAndSalt_2026-10-23_v1.pdf`.
3. Rename the draft from "Draft" to "Sent", so nothing updates it.
4. Send the PDF from your own email. You click send.
5. Update the Clients tab: status Sent, and the date.

You should have a dated PDF in your sent mail and a matching row in your sheet.

If your price changes later, the client keeps the price in the copy you sent, until you decide otherwise. To send a new one, make a v2 and say what changed.

Signing is yours too. Never let AI sign for you.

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

Once a month, ask Claude:

```text
Here are my last 8 proposals and whether each was Won, Lost or No reply (with the reason if I know it).
What patterns do you see in package choice, price, and the "What we heard" section between won and lost deals?
Suggest one change to my packages and one change to my template. Keep it to 6 bullet points.
```

You should see six points. Update the facts sheet with what you agree with.

:::try-it
Write the "Packages" tab of your Offer facts sheet right now with one package: its name, three things included and the monthly price. That one row is the start of every proposal you will send.
:::

## If it goes wrong

- **Claude added a claim you cannot prove.** Delete it. Say again: "Use only what is in my facts sheet."
- **The proposal runs to three pages.** Say: "One page. Under 450 words."
- **A helper changed a sent proposal.** That should never happen. Check the name says "Sent", and resend your PDF if the client saw a wrong copy.
- **The client asks for a discount.** Decide yourself. Then put the new price in their row and make a v2.

:::checkpoint
Q: You raise your monthly price in the Offer facts sheet. A proposal you sent last week is still waiting for a signature. What should happen to it?
- [ ] The Dot updates it automatically so it shows the new price
- [x] Nothing: it's tagged Sent and frozen as a PDF; you decide separately whether to honor the old price
- [ ] The Dot emails the client the new price
Why: Sent proposals are frozen so the client signs what they read. Only drafts update automatically, and nothing reaches a client without your click.
:::

:::takeaways
- A proposal is a template plus a facts sheet. Keep the facts in one place.
- Claude drafts from your call notes and plays the doubtful buyer before you send.
- Drafts follow the facts sheet. Sent copies never change.
- Freeze a dated PDF before you send. You send and you sign.
:::

## Go deeper

- [OpenAI launches Dots and ChatGPT Space (VentureBeat)](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams) - Dots, Custom Rules and pages that stay current
- [OpenAI launches Dots (TechCrunch)](https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/) - what a Dot is and who can get one
- [Claude Cowork overview](https://claude.com/cowork) - the Claude way to update documents on a timer
