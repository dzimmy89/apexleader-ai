---
module: 1
lesson_number: 1
course: ai-marketing
template: v3
---

# Exercise 1: Build and Approve Your First 30-Day Calendar

:::key-concept
At the end you have 30 days of content planned in a spreadsheet. AI drafts it from your brand kit and your offer. You review every row and mark the keepers. Each later exercise in this course reads from that sheet.
:::

**Time:** 40 minutes · **You'll need:** Claude (or ChatGPT/Gemini), Google Sheets or Excel, your brand kit from Brand in a Day · **Builds on:** Lesson 1

:::video
id: mkt-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-marketing/mkt-ex1-setup.mp4
captions: /learn/video/ai-marketing/mkt-ex1-setup.vtt
poster: /learn/video/ai-marketing/mkt-ex1-setup.jpg
transcript: Thirty days of posts, one sheet, and a Status column that you control. Let's build it. In this exercise you'll build and approve your first content calendar. Set up a Marketing project with your brand kit, your offer and a short customer profile. Ask Claude for four pillars, and keep the three or four that sound like your customers. Write your rhythm in one line, like LinkedIn on Monday, Wednesday and Friday, plus a blog article on Thursday. Generate the calendar with ten columns, every row as draft. Move it into a sheet, then review it in one pass: approve, edit, or delete. Refill the gaps, and repurpose week one's article into three posts and a newsletter paragraph. So: how many rows can you honestly approve, and does every claim have a source? Pause here and build your calendar.
:::

## Warm-up

:::checkpoint
Q: Claude drafts a post saying "Food truck owners lose an average of $4,000 a year to missed deductions." You have no source for that number. What do you do?
- [ ] Post it, since AI tools are usually right about numbers
- [x] Cut the number or replace it with a fact you can source, and note the source in the calendar
- [ ] Soften it to "about $4,000" and post it
Why: AI tools can invent plausible numbers. Anything you publish is your claim, so every figure needs a source you can name.
:::

## Steps

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with a brand kit and no plan, posting when you remember. You finish with a Content Calendar sheet of 30 days, three or four pillars, a rhythm in one line, at least 12 approved rows each with a source, and week one's article repurposed into drafts.
before:
  label: Where you start
  title: Posting when you remember
  items:
    - A brand kit from Brand in a Day, and an offer
    - No pillars, no rhythm, no sheet
after:
  label: What you'll have
  title: An approved 30-day calendar
  items:
    - Three or four pillars in your customers' words
    - Your rhythm in one line
    - At least 12 approved rows, each with a source
    - Week one's article repurposed into drafts
source: Exercise 1
:::

1. **Set up your project.** In Claude, create a Project called `Marketing`. Upload your brand kit, one paragraph on your offer and a short description of your customer. No business yet? Use **Rolling Ledger**: monthly bookkeeping for food truck owners at $149 a month.

2. **Get your themes.** A content pillar is a theme you post about again and again. Paste:

   ```text
   You are my head of content. Using the files in this project, propose 4 content
   pillars for the next 30 days. For each: the customer problem in their words,
   3 post ideas, the best channel, and how it leads toward our offer. No hype words.
   Flag anything that would need an accountant's or lawyer's review.
   ```

   Keep three or four. Rewrite any that do not sound like your customers.

3. **Pick your rhythm.** Choose one main channel and how many posts a week. Three is a good start. Write it in one line, such as "Facebook Mon/Wed/Fri".

4. **Ask for the calendar.** Paste:

   ```text
   Build a 30-day content calendar starting Monday [date]. Columns:
   Date | Day | Channel | Pillar | Working title | Hook | Format | Call to action |
   Source or proof needed | Status
   Rhythm: [your rhythm]. Every 4th post points to our offer. Status = draft on
   every row. In "Source or proof needed", say what fact or example I must supply.
   Return a table only.
   ```

   You should see a table with a row for each post and a Status column.

5. **Move it into a sheet.** Paste it into Google Sheets or Excel. Name the tab `Content Calendar`. Add a `Notes` column. Keep it private for now.

6. **Review every row once.** Approve it, edit and approve it, or delete it. Check four things: it is true, it sounds like you, it names no client and it teaches or shows one thing. Change Status to `approved` on the keepers.

7. **Fill the gaps.** Tell Claude which rows you deleted and ask for new ones. Review those the same way.

8. **Reuse week one.** Take your first article idea. Ask for three social posts and one newsletter paragraph from it. Add them to the sheet as `draft`.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: Four minutes to set up the project, five to get pillars, two to pick a rhythm, four to generate the calendar and move it into a sheet, fifteen to review every row, five to refill the gaps and five to repurpose week one.
steps:
  - title: Set up the project
    text: Brand kit, offer, customer. Or Rolling Ledger
    time: 4 min
  - title: Get your pillars
    text: Keep three or four
    time: 5 min
  - title: Pick your rhythm
    text: One line, such as LinkedIn Mon, Wed, Fri
    time: 2 min
    who: you
  - title: Generate it, into a sheet
    text: 10 columns, every row draft
    time: 4 min
  - title: Review in one pass
    text: Approve, edit then approve, or delete
    time: 15 min
    who: you
  - title: Fill the gaps
    text: Claude refills deleted rows
    time: 5 min
  - title: Repurpose week one
    text: Three posts and a newsletter paragraph
    time: 5 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A post quotes a number you cannot prove.** Delete the number or the post. A made-up figure is the fastest way to lose trust.
- **Every post sounds the same.** Give Claude two posts you wrote yourself and say "match this voice".
- **Thirty days feels like too much.** Approve the first two weeks. Come back for the rest.

## Done when

- [ ] Your sheet has 30 days of rows with all ten columns plus Notes
- [ ] At least 12 rows are marked `approved` and every approved claim has a source noted
- [ ] No row names a real client or states tax or legal advice as fact
- [ ] Your weekly rhythm is written at the top of the sheet or in your project notes

:::example
title: See an example result
Here is the first calendar for the sample business, Rolling Ledger, after one review pass. The rows are examples; yours will follow your own rhythm and pillars.

:::video
id: mkt-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-marketing/mkt-ex1-reveal.mp4
captions: /learn/video/ai-marketing/mkt-ex1-reveal.vtt
poster: /learn/video/ai-marketing/mkt-ex1-reveal.jpg
transcript: For Rolling Ledger, thirty days became twenty-one rows, and fifteen of them earned approval. Here's the example. The rhythm is LinkedIn on Monday, Wednesday and Friday, plus a blog article every Thursday. Over thirty days, that's thirteen posts and four articles: seventeen rows. The four pillars are money mistakes food truck owners make, tax season without panic, behind the scenes, and client stories. The review took forty minutes. Ten rows were approved as written, and three more after edits. Four were deleted: one quoted a four-thousand-dollar figure with no source, and one named a real client. Claude refilled those four rows, and two of the new ones were approved. Then week one's article became three LinkedIn posts and a newsletter paragraph, all still draft. That's fifteen approved rows, and six drafts waiting for next week's review.
:::

:::figure
id: result
kind: bars
track: marketing
eyebrow: Example result · Rolling Ledger
title: 21 rows after one 40-minute review
alt: Rolling Ledger's calendar after one review has 21 rows. 10 approved as written, 3 approved after edits, 2 refills approved, and 6 still draft, 2 refills and 4 repurposed pieces. Four rows were deleted, one with an unsourced claim and one naming a real truck without permission.
unit: rows
items:
  - label: Approved as written
    value: 10
    tone: ok
  - label: Edited, then approved
    value: 3
    tone: ok
  - label: Refills approved
    value: 2
    tone: ok
  - label: Still draft
    value: 6
    note: 2 refills and 4 repurposed pieces
    tone: muted
takeaway: "4 rows deleted, including \"$4,000 a year in missed deductions\" (no source) and a post naming a real truck (no permission)."
source: Exercise 1, example result
note: Example numbers
:::

**Rhythm:** LinkedIn Monday, Wednesday and Friday, blog article Thursday. Over 30 days that is 13 posts and 4 articles, so 17 rows.

**Pillars:** money mistakes food truck owners make, tax season without panic, behind the scenes of running a food truck, client stories.

| Day | Channel | Pillar | Working title | Source or proof needed | Status |
|---|---|---|---|---|---|
| Mon | LinkedIn | Money mistakes | The fuel and commissary receipts trucks lose most often | Founder's own client notes, no names | approved |
| Wed | LinkedIn | Tax season | What to gather in January so April is boring | IRS Schedule C instructions | approved (edited) |
| Thu | Blog | Tax season | A food truck owner's year-end checklist | IRS Schedule C instructions | approved |
| Fri | LinkedIn | Behind the scenes | How I close a client's month in 40 minutes | Founder's own process | approved |
| Mon | LinkedIn | Money mistakes | Food truck owners lose $4,000 a year to missed deductions | None found | deleted |
| Wed | LinkedIn | Client stories | (named a real truck) | No permission | deleted |

**After the review:**

| Result | Rows |
|---|---|
| Approved as written | 10 |
| Edited, then approved | 3 |
| Deleted and refilled by Claude | 4 (2 refills approved, 2 still draft) |
| Repurposed from week one's article (3 LinkedIn posts, 1 newsletter paragraph) | 4, all draft |
| **Total** | **21 rows: 15 approved, 6 draft** |

The review took 40 minutes. Every fourth row points to the $149-a-month offer, and every approved claim has a source in its row.

A patio builder's themes might be: finished jobs, how a patio is built, care tips and answers to common questions.
:::

:::coached
**For 1-on-1 coaching clients.** Build the calendar for your own business, then stress-test it:

1. Pull your last 90 days of posts (or a competitor's if you have none) and ask Claude which three performed best and why. Use that to reweight your pillars.
2. Add a `Goal` column (awareness, trust, lead) and make sure each week has at least one lead-focused post with a clear next step.
3. Draft week one in full, final copy ready to post, and note how long your review took.

**Bring to your session:** your calendar sheet, your pillar list, week one's final copy and your review time.

**Your coach will:**
- Pressure-test your pillars against what your buyers actually ask about
- Mark the three posts most likely to produce a lead and tighten their calls to action
- Help you set a review rhythm you can keep for 30 days
:::
