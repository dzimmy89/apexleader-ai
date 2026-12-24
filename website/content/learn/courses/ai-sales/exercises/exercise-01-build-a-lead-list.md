---
module: 1
lesson_number: 1
course: ai-sales
template: v3
---

# Exercise 1: Build Your First 25-Prospect Lead List

:::key-concept
At the end you have a one-page customer profile and a Google Sheet of 25 possible customers. Each one has a score and a link that shows where the facts came from. Every later exercise in this course runs on this sheet.
:::

**Time:** 40 minutes · **You'll need:** a Google account, an AI assistant with web search (Claude, ChatGPT or Gemini) · **Builds on:** Lesson 1

:::video
id: sales-ex1-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-sales/sales-ex1-setup.mp4
captions: /learn/video/ai-sales/sales-ex1-setup.vtt
poster: /learn/video/ai-sales/sales-ex1-setup.jpg
transcript: One profile, one sheet, and twenty-five prospects you can defend. Let's build your first lead list. In this exercise you'll write your customer profile and turn it into a scored list. Write one sentence: I help who, with what problem, so they can reach what outcome. Fill in the five-part profile and a why-now line. Create a sheet with twelve columns, from business name to date added. Run the research prompt for thirty matches. Paste the table in, then open the sources for five random rows. If two or more are wrong, tighten the prompt and rerun. Score each row as fit plus signal. Delete the excluded rows, sort by score, and keep the top twenty-five. Finally, add an empty do-not-contact tab. So: does every row trace back to a source the business published? Pause here and build your list.
:::

## Warm-up

:::checkpoint
Q: Which of these is the best "why now" signal for a food truck prospect?
- [ ] They have a website
- [x] They announced a second truck last month
- [ ] They have more than 100 Google reviews
Why: A "why now" signal is a recent change that creates a need. A second truck means more transactions, more staff and messier books.
:::

## Steps

:::figure
id: start
kind: compare
track: sales
eyebrow: Exercise 1 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with an offer and no list. You finish with an ICP doc holding a one-sentence offer, a five-part profile and a why-now line, a Lead list sheet of 25 scored prospects each with a source, no guessed emails, and an empty Do not contact tab ready for the Sales Bot.
before:
  label: Where you start
  title: An offer, no list
  items:
    - A business, or the Rolling Ledger sample
    - No written profile, no sheet
after:
  label: What you'll have
  title: 25 scored, sourced prospects
  items:
    - An ICP doc with a one-sentence offer and why-now line
    - A 12-column Lead list sheet, 25 rows, each with a source
    - "\"unknown\" where a contact could not be confirmed"
    - An empty Do not contact tab for Exercise 2
source: Exercise 1
:::

1. **Pick your business.** Use your own, or the sample for this course: Rolling Ledger, monthly bookkeeping for food truck owners. Make a Google Doc called `ICP`. That is short for ideal customer profile. At the top write: "I help [who] with [problem] so they can [outcome]."

2. **Fill in the profile.** Under that line add five parts: Who, Where, Size signal, Pain signal and Disqualifier. Add a "Why now" line with two or three recent events that make someone more likely to buy.

3. **Create the sheet.** Make a Google Sheet called `Lead list`. Put these columns in row 1:

```text
Business name | City | Website | Contact email or form URL | Contact name | Why-now signal | Source URLs | Fit (1-3) | Signal (0-2) | Score | Status | Date added
```

4. **Run the research.** Paste this into your AI assistant with your profile filled in:

```text
You are my sales research assistant. Find 30 businesses that match this profile.
[paste your five-part profile and Why now line]

Return a table with exactly these columns:
Business name | City | Website | Contact email or form URL | Contact name | Why-now signal | Source URLs

Rules:
- Use only information the business published itself or reputable public directories.
- Write "unknown" for anything you cannot confirm. Never guess an email address.
- No personal phone numbers or home addresses. Do not use LinkedIn data.
- Keep franchises or disqualified businesses in the table with "EXCLUDE" in the Why-now column.
```

   You should see a table of about 30 businesses with a source link in each row.

5. **Paste and spot-check.** Paste the table into your sheet. Open the source links for five random rows. Fix what is wrong, or mark it "unknown". If two or more of the five are wrong, add a rule such as "only list an email that appears on the business's own contact page". Then run it again.

6. **Score each row.** Fill Fit and Signal by hand. Or try the AI function in Google Sheets, if your plan has it:

```text
=AI("Rate fit from 1 (poor) to 3 (strong) for [your offer] based on this row. Reply with the number only.", A2:F2)
```

   Set Score to `=H2+I2` and fill it down. Change any score you disagree with.

7. **Trim to 25.** Delete the EXCLUDE rows. Sort by Score and keep the top 25. Set Status to "New" and fill in Date added.

8. **Add a "Do not contact" tab.** Leave it empty for now. Your Sales Bot checks it before every draft from Exercise 2 on.

:::figure
id: route
kind: flow
track: sales
eyebrow: Exercise 1 · route map
title: Your 40 minutes, step by step
alt: Five minutes for the offer sentence and five-part profile, two to create the 12-column sheet, eight to run the research prompt, ten to paste and spot-check five rows, rerunning if two are wrong, ten to score every row and five to trim to 25 and add the Do not contact tab.
steps:
  - title: Offer and profile
    text: One sentence, five parts, why now
    time: 5 min
    who: you
  - title: Create the sheet
    text: 12 columns in row 1
    time: 2 min
  - title: Run the research prompt
    text: 30 matches, sources, "unknown" allowed
    time: 8 min
  - title: Spot-check 5 rows
    text: 2 or more wrong means tighten and rerun
    time: 10 min
    who: you
  - title: Score every row
    text: Fit + Signal, override any AI score
    time: 10 min
    who: you
  - title: Trim to 25, add the tab
    text: Status New, Do not contact tab
    time: 5 min
source: Exercise 1, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The assistant makes up emails.** Tell it to list an email only when it can link to the page that shows it. A contact form link is fine.
- **You get big chains, not small firms.** Add them to your Disqualifier line and run it again.
- **Fewer than 25 good rows.** Widen Where by one city or region. Do not loosen Who.

## Done when

- [ ] Your ICP doc has a one-sentence offer, a five-part profile and a "Why now" line
- [ ] Your Lead list sheet has 25 rows, each with at least one source URL
- [ ] No row has a guessed email; unconfirmed contacts say "unknown"
- [ ] Every row has a Score and Status "New"
- [ ] A "Do not contact" tab exists

:::example
title: See an example result
Here is the first lead list for the sample business, Rolling Ledger. The businesses below are made up for this example; your list will hold real, sourced businesses.

:::video
id: sales-ex1-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-sales/sales-ex1-reveal.mp4
captions: /learn/video/ai-sales/sales-ex1-reveal.vtt
poster: /learn/video/ai-sales/sales-ex1-reveal.jpg
transcript: For Rolling Ledger, thirty matches became twenty-five prospects, and not one guessed email. Here's the example. The profile targets independent food truck owners in Austin and Denver, with one to three trucks. The researcher returned thirty rows. Three were franchise trucks, marked exclude. The spot-check opened five rows. One listed an owner email that didn't appear on the truck's own pages, so it became unknown. One wrong out of five passes the check. That left twenty-seven rows to score. Six scored five, eleven scored four, eight scored three, and two scored two. The two lowest were cut, leaving twenty-five. Four of them have no public email, so the sheet uses their contact form instead. Every row is marked new, and the do-not-contact tab is ready for exercise two.
:::

:::figure
id: result
kind: funnel
track: sales
eyebrow: Example result · Rolling Ledger
title: 30 found, 25 kept
alt: Rolling Ledger's research returned 30 businesses. 3 franchise trucks were marked exclude and removed, leaving 27 scored. The spot-check found one wrong email out of five, changed to unknown, so the list passed. Scores were six 5s, eleven 4s, eight 3s and two 2s. The two lowest were cut, leaving 25, all Status New, 4 using a contact form.
sources:
  - label: Austin, TX
    icon: map-pin
  - label: Denver, CO
    icon: map-pin
stages:
  - n: 30
    label: Researcher returned
    note: Sourced rows, "unknown" allowed
  - n: 27
    label: Scored
    note: 3 franchise trucks marked EXCLUDE
  - n: 25
    label: Kept, Status New
    note: Two lowest scores cut, 4 use a contact form
takeaway: The spot-check found 1 wrong email in 5 rows. It became "unknown" and the list passed.
source: Exercise 1, example result
note: Example numbers, made-up businesses
:::

**Offer sentence:** I help independent food truck owners with monthly bookkeeping so they can stop dreading tax season.

**Profile:** independent food truck owners in Austin, TX and Denver, CO, 1 to 3 trucks, up to 10 staff, cash-heavy sales, owner does admin. Exclude franchise trucks, restaurant groups and commissary kitchens. **Why now:** a second truck, a hiring post, or a new catering menu.

| Business name (example) | City | Contact | Why-now signal | Fit | Signal | Score | Status |
|---|---|---|---|---|---|---|---|
| Sample Taco Truck A | Austin | Published contact email | Second truck launching next month | 3 | 2 | 5 | New |
| Sample Coffee Truck B | Denver | Contact form only | Hiring a second cook | 3 | 1 | 4 | New |
| Sample BBQ Truck C | Austin | unknown (owner email not on its pages) | New catering menu posted | 2 | 1 | 3 | New |
| Sample Franchise Truck D | Denver | - | EXCLUDE: franchise | - | - | - | Removed |

**How the list got to 25:**

| Step | Rows |
|---|---|
| Researcher returned | 30 |
| Marked EXCLUDE (franchise trucks) and removed | 3 |
| Spot-check of 5 rows | 1 wrong email, changed to unknown (passes: fewer than 2 wrong) |
| Scored | 27: six 5s, eleven 4s, eight 3s, two 2s |
| Cut the two lowest | 2 |
| **Kept** | **25, Status New, 4 using a contact form** |

The "Do not contact" tab is in place and empty, ready for Exercise 2.

A patio builder's list might be homeowners' groups, pool companies and builders in their county, with "new pool permit" as the why-now signal.
:::

:::coached
**For 1-on-1 coaching clients.** Do this on your real business, with a sharper target.

1. Write two competing ICPs (for example, two different customer types) and build a 15-row list for each.
2. Add a column "Evidence of pain" with a direct quote or detail from each prospect's own site or reviews.
3. Pick the ICP you'd bet on for the next 90 days and write three sentences on why.

**Bring to your session:** both lists, your ICP docs, and your choice with its reasoning.

**Your coach will:**
- Pressure-test your ICP choice against your offer and pricing
- Review ten rows for source quality and "why now" strength
- Help you set the weekly volume target your outreach will start at
:::
