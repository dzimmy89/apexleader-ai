---
module: 1
lesson_number: 5
course: ai-sales
template: v3
---

# Exercise 5: Build a Proposal System and Send Version One

:::key-concept
At the end you have one sheet that holds your prices and terms, a one-page proposal template and a first proposal drafted from them. An AI helper keeps drafts in line with the sheet. A dated PDF is saved and ready to send.
:::

**Time:** 35 minutes · **You'll need:** Claude, ChatGPT with a Dot (on Plus, Pro or Business) or Claude working on your files, your Pipeline and call notes from Exercise 4 · **Builds on:** Lesson 5

:::video
id: sales-ex5-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-sales/sales-ex5-setup.mp4
captions: /learn/video/ai-sales/sales-ex5-setup.vtt
poster: /learn/video/ai-sales/sales-ex5-setup.jpg
transcript: One facts sheet, one template, and a version one that never changes. Let's build your proposal system. In this exercise you'll draft, test and freeze your first proposal. Create Offer facts with four tabs: packages, terms, proof and clients, and fill in at least two packages. Generate a template with placeholders that match your columns. Draft the first proposal from your call notes, and run the skeptical buyer critique. Then highlight every number and every result. If it isn't in your facts sheet, delete it. Set up the updater, a Dot or a scheduled task, with rules that block sharing and sending. Test it: change one price by a dollar, run the updater, and confirm the draft changed and logged it. Then change it back. Freeze version one as a dated PDF, tag the original as sent, and send it yourself. So: can anything in the PDF change now? Pause here and build it.
:::

## Warm-up

:::checkpoint
Q: Where should your walk-away price and margin notes live?
- [ ] In the proposal Page, hidden at the bottom
- [x] In your private Offer facts sheet, never on the client's Page
- [ ] In the email you send with the proposal
Why: Anything on a shared Page is visible to everyone who can open it. Internal numbers stay in your private source of truth.
:::

## Steps

:::figure
id: start
kind: compare
track: sales
eyebrow: Exercise 5 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with call notes and no proposal system. You finish with an Offer facts sheet of four tabs, a template whose placeholders match its columns, a first proposal where every number traces to the sheet, an updater you tested with a one-dollar price change, and a dated v1 PDF tagged Sent.
before:
  label: Where you start
  title: Call notes, no system
  items:
    - Your Pipeline and call notes from Exercise 4
    - Prices and terms in your head
after:
  label: What you'll have
  title: A proposal system and v1
  items:
    - An Offer facts sheet with four tabs
    - A first proposal where every claim traces to it
    - An updater you tested with a $1 price change
    - A dated v1 PDF, tagged Sent
source: Exercise 5
:::

1. **Create Offer facts.** Make a Google Sheet with four tabs: Packages, Terms, Proof and Clients. Add at least two packages and your payment terms. Add one proof point you can back up, or write "None yet". Add a Clients row for the prospect from Exercise 4.

2. **Make the template.** Run the template request from Lesson 5 in Claude. Save the result as `Proposal template`. Its blanks must match your sheet's column names exactly.

3. **Draft the first proposal.** Give Claude your call notes, the template and the client's row. Then run the "skeptical truck owner" request from Lesson 5. Apply the edits you agree with.

4. **Check every claim.** Highlight each number and each result. Find each one in Offer facts. Delete any that is not there.

5. **Set up the updater.** Choose one:
   - **ChatGPT Dot:** create a Page in ChatGPT Space for this proposal. Tag it "Proposal - Draft". Give your Dot the job from Lesson 5. In Custom Rules, forbid sharing Pages and sending messages outside the business.
   - **Claude:** put the draft in a connected folder named `Proposals/Drafts`. Schedule a daily task that checks drafts against Offer facts and logs any change. Tell it never to touch `Proposals/Sent`.

6. **Test the update.** Change one package price in Offer facts by a dollar. Run the updater once.

   You should see the new price in the draft and a line in the log. Change the price back and run it again.

7. **Freeze version one.** Export the proposal as `Proposal_<Client>_<YYYY-MM-DD>_v1.pdf`. Move or retag the original as Sent so it stops updating.

8. **Send, if the deal is real.** Send the PDF from your own email with a three-line note. Update the Clients tab and your Pipeline: stage "Proposal sent", next step "Follow up", date in three business days.

:::figure
id: route
kind: flow
track: sales
eyebrow: Exercise 5 · route map
title: Your 35 minutes, step by step
alt: Eight minutes to fill the Offer facts sheet, three to generate the template, six to draft and critique the first proposal, five to check every number against the sheet, six to set up a Dot or Cowork updater, four to test it with a one-dollar price change and three to freeze a dated v1 PDF and tag the original Sent.
steps:
  - title: Fill Offer facts
    text: Four tabs, at least two packages
    time: 8 min
    who: you
  - title: Generate the template
    text: Placeholders match the columns
    time: 3 min
  - title: Draft and critique
    text: The skeptical buyer prompt
    time: 6 min
  - title: Check every claim
    text: Not in the sheet? Cut it.
    time: 5 min
    who: you
  - title: Set up the updater
    text: Dot or Cowork, no sharing or sending
    time: 6 min
  - title: Test with $1
    text: It updates and logs, then change it back
    time: 4 min
  - title: Freeze v1
    text: Dated PDF, tag Sent, you send
    time: 3 min
    who: you
source: Exercise 5, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The draft shows your lowest price or margin.** Those notes belong in a private file the helper cannot open. Move them out of Offer facts.
- **The updater changed a sent proposal.** Restore it from version history. Move sent files to a folder the helper cannot edit.
- **A blank in the template did not fill.** Its name does not match a column. Make them the same.

## Done when

- [ ] Offer facts has Packages, Terms, Proof and Clients tabs filled in
- [ ] Every number and claim in the proposal traces to the facts sheet
- [ ] The updater changed a draft when you changed a price, and logged it
- [ ] A dated v1 PDF exists, and the original is tagged or filed as Sent
- [ ] Rules block the agent from sharing or sending anything to clients

:::example
title: See an example result
Here is the proposal system for the sample business, Rolling Ledger, and version one for Smoke and Salt Tacos.

:::video
id: sales-ex5-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-sales/sales-ex5-reveal.mp4
captions: /learn/video/ai-sales/sales-ex5-reveal.vtt
poster: /learn/video/ai-sales/sales-ex5-reveal.jpg
transcript: For Rolling Ledger, version one went to Dana with every number traced to the facts sheet. Here's the example. Offer facts has two packages. Monthly Books is one hundred forty-nine dollars a month, with no setup fee. Monthly Books plus Payroll Prep is two hundred twenty-nine dollars a month, with a ninety-nine dollar setup fee. Smoke and Salt Tacos chose the first, for two trucks. Claude's draft quoted Dana's own words about Sunday nights. Its critique raised three objections: cost, switching effort, and her business partner Sam. The founder added one sentence for each. Highlighting found nine numbers. Eight traced to the sheet. One, saves ten hours a month, didn't, so it was deleted. The Dot test changed one price by a dollar. The draft updated and logged it, and the price went back. Version one is a dated PDF, the page is tagged sent, and the founder emailed it herself.
:::

:::figure
id: result
kind: stats
track: sales
eyebrow: Example result · Rolling Ledger
title: Proposal v1 for Smoke and Salt Tacos
alt: Rolling Ledger offers Monthly Books at 149 dollars a month and Monthly Books plus Payroll Prep at 229 dollars with a 99 dollar setup fee. In v1, 8 of 9 numbers traced to the facts sheet and one claim was cut. The updater test moved 149 to 150 and back, logging both. The v1 PDF was tagged Sent and emailed on October 23.
items:
  - value: $149/mo
    label: Monthly Books
    note: No setup fee
  - value: $229/mo
    label: + Payroll Prep
    note: $99 setup
  - value: 8 of 9
    label: Numbers traced
    note: 'Cut: "clients save 10 hours a month"'
    key: true
  - value: v1 PDF
    label: Frozen Oct 23
    note: Tagged Sent, emailed by the founder
takeaway: "Updater test: $149 to $150 and back. The Dot updated the draft and logged both changes."
source: Exercise 5, example result
note: Example numbers
:::

| Offer facts tab | Example rows |
|---|---|
| Packages | Monthly Books: $149 a month, no setup fee. Monthly Books + Payroll Prep: $229 a month, $99 setup |
| Terms | Billed monthly, cancel with 30 days' notice, out of scope: tax filing |
| Proof | One quote from a past client, permission dated Sep 14, 2026 |
| Clients | Smoke and Salt Tacos: Dana, 2 trucks, "Sunday nights", Monthly Books, Draft |

**Critique (as a skeptical truck owner):** cost, the effort of switching from a spreadsheet, and needing her partner Sam's yes. The founder added one sentence for each, including an offer to walk Sam through the sample report.

```text
CLAIM CHECK: 9 numbers highlighted. 8 traced to Offer facts. Cut: "clients save 10 hours a month".
UPDATER TEST: Monthly Books $149 -> $150. The Dot updated the draft and logged
"price changed per Packages tab". Changed back to $149; the Dot logged that too.
Dot rules: prohibit sharing Pages or sending messages; require approval for anything leaving ChatGPT.
FROZEN: Proposal_SmokeAndSalt_2026-10-23_v1.pdf. Page tag: Proposal - Sent.
Sent by the founder from her own email. Clients tab: Sent, Oct 23. Pipeline: Proposal sent.
```

A patio builder's Packages tab might list patio, walkway and retaining wall work, with "price after site visit" and no figure.
:::

:::coached
**For 1-on-1 coaching clients.** Build a proposal you can price with confidence.

1. Add a "Good, Better, Best" option set to your Packages tab with clear differences.
2. Draft proposals for two real prospects and send at least one.
3. Write down what you'd change about price after seeing their reactions.

**Bring to your session:** your Offer facts sheet, both proposals, and any client responses.

**Your coach will:**
- Review your packaging and pricing logic line by line
- Check your proof points for accuracy and permission
- Help you plan the follow-up for each open proposal
:::
