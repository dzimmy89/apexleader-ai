---
module: 1
lesson_number: 1
course: ai-sales
template: v3
checked: 2026-12
needs: ai-sales/0
pairs: validate-the-idea/1, google-gemini/3, get-found/11
---

# Lesson 1: Build a Lead List

:::video
id: sales-l1-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l1-overview.mp4
captions: /learn/video/ai-sales/sales-l1-overview.vtt
poster: /learn/video/ai-sales/sales-l1-overview.jpg
transcript: Five thousand scraped names nobody wanted to hear from, or thirty businesses you picked for a reason. The short list wins. This is AI Sales, lesson one: build a lead list. In this lesson: write the profile, research matches, score the list, and know where the lines are. First, write a five-part customer profile: who, where, size, pain and disqualifier, plus a why-now signal. Then have an AI research assistant find thirty matches, with fixed columns and a source link for every fact. Unknown is an allowed answer. A guessed email is not. Spot-check five rows yourself. Score each row on fit and signal, and keep the top twenty to thirty. Use public business information only: no LinkedIn scraping, and no bought lists. Then refresh the list every month. First, the profile.
:::

:::key-concept
A lead is a business that might buy from you. A lead list is only as good as the description behind it. Write down just who you sell to. Then have an AI research helper find businesses that match, fill in a fixed set of columns and show where each fact came from. You review the list before a single message goes out.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 1 of 9
title: From "post more and hope" to 30 sourced prospects
alt: You start with no list, just posting more and hoping. The lesson writes a five-part customer profile with a why-now signal, has an AI researcher return fixed columns with a source for every fact, then scores and trims the list with a formula. You finish with 20 to 30 sourced prospects that every later lesson runs from.
start:
  title: Post more and hope
  text: No list, or a scraped file nobody asked to be on.
steps:
  - title: Write the profile first
    text: Five parts plus a why-now signal
  - title: Research with sources
    text: Fixed columns, "unknown" allowed
  - title: Score, trim, keep it alive
    text: Fit + Signal, monthly refresh
end:
  big: 20-30
  text: Sourced prospects, each with a reason you picked them. The Sales Bot, CRM and proposals all build on this list.
source: AI Sales, Lesson 1
:::

## What you'll be able to do

- Write a customer profile that an AI tool can follow
- Run a research request that returns a clean list of 25 to 50 prospects, with sources
- Score and trim the list with simple numbers, not by gut
- Stay inside privacy rules and each platform's terms

## Before you start

You need:

- An AI assistant that can search the web, such as Claude with web search on
- Google Sheets
- About 40 minutes

## Why this matters

Most owners skip the list and go straight to "posting more". That works slowly, if at all.

A short list of the right 30 businesses, each with a reason you picked it, is worth more than a file of 5,000 names nobody wanted to hear from. It also feeds the rest of this course.

## Step 1: Write the profile before you search

AI research tools are fast and literal. Ask for "small businesses that need bookkeeping" and you get a vague pile. Give a profile and you get a list you can use.

Salespeople call this an ideal customer profile, or ICP. It has five parts.

| Part | Example (sample business: bookkeeping for food truck owners) |
|---|---|
| Who | Independent food truck owners: single trucks and small multi-truck operators |
| Where | Within the US, start with two metro areas you know |
| Size signal | 1 to 3 trucks, 1 to 10 staff |
| Pain signal | Cash-heavy sales, catering inquiries handled by DM, no posted catering menu, owner does admin, recently added a truck |
| Disqualifier | Franchise trucks and trucks run by restaurant groups (they have corporate accounting), commissary kitchens |

:::figure
id: icp
kind: cards
track: sales
eyebrow: Step 1 · The profile
title: Five parts an AI researcher can follow, plus why now
alt: A customer profile has five parts, shown with the food truck example. Who is independent truck owners. Where is two metro areas you know. Size is 1 to 3 trucks and 1 to 10 staff. Pain is cash-heavy sales and the owner doing admin. Disqualifier is franchises and restaurant groups. A sixth card, why now, lists a second truck, a hiring post or a new catering menu.
items:
  - title: Who
    text: Independent food truck owners, single trucks and small multi-truck operators
    icon: users
  - title: Where
    text: In the US, starting with two metro areas you know
    icon: map-pin
  - title: Size signal
    text: 1 to 3 trucks, 1 to 10 staff
    icon: ruler
  - title: Pain signal
    text: Cash-heavy sales, catering by DM, owner does the admin
    icon: flame
  - title: Disqualifier
    text: Franchise trucks, restaurant groups, commissary kitchens
    icon: ban
  - title: Why now
    text: A new truck, a hiring post, a new catering menu, a price change
    icon: clock
    tag: The reason to reach out this month
    key: true
action: Write "Why now" as its own line under the profile. It turns a list into a reason to write.
source: Lesson 1, Step 1
note: Rolling Ledger sample business
:::

Write one more line under it called "Why now". This is the event that makes a prospect more likely to say yes this month: a new location, a job ad or a recent opening. A sign like that turns a list into a reason to get in touch.

Write your own five parts and your "Why now" line now.

:::video
id: sales-l1-profile
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l1-profile.mp4
captions: /learn/video/ai-sales/sales-l1-profile.vtt
poster: /learn/video/ai-sales/sales-l1-profile.jpg
transcript: AI researchers are fast and literal. Ask for small businesses that need bookkeeping, and you'll get a vague pile. Give it a profile instead, in five parts. Who: independent food truck owners, from single trucks to small fleets. Where: start with two metro areas you know. Size signal: one to three trucks, and up to ten staff. Pain signal: cash-heavy sales, catering requests handled by DM, and an owner doing the admin. Disqualifier: franchise trucks, restaurant groups and commissary kitchens. Then add one more line: why now. That's the recent event that makes a yes more likely this month, like a second truck, a hiring post, or a new catering menu. A profile like this turns a list of names into a list of reasons to reach out. Next: let the researcher find matches.
:::

## Step 2: Have AI find matches

1. Open your AI assistant. Turn on web search.
2. Paste this. Swap in your own profile.

```text
You are my sales research assistant. Find 30 businesses that match this profile.

Profile:
- Who: independent food truck owners, single trucks and small multi-truck operators
- Where: Austin, TX and Denver, CO metro areas
- Size: 1 to 3 trucks, 1 to 10 staff
- Exclude: franchise trucks, trucks run by restaurant groups, commissary kitchens

For each business return one row with these columns, as a table:
Business name | City | Website | Public business email or contact form URL | Owner or manager name if publicly listed | Why-now signal | Source URL for each fact

Rules:
- Use only information the business has published itself (its website, its Google Business Profile, its own social pages) or reputable directories, such as local food truck associations and event vendor lists.
- If you cannot confirm a field, write "unknown". Do not guess emails.
- Do not include personal phone numbers or home addresses.
- Mark franchise trucks with "EXCLUDE" instead of dropping them, so I can see your reasoning.
```

You should see a table of about 30 rows, each with source links.

3. Paste the table into a new Google Sheet called "Lead list".
4. Check five rows yourself. Click the source links.

If two of the five are wrong, the list is not ready. Tighten the request and run it again.

:::figure
id: spotcheck
kind: flow
track: sales
eyebrow: Step 2 · Research, then check
title: Five rows decide whether the list is ready
alt: Paste the research prompt with the profile and fixed columns. The assistant returns a table with a source URL for every fact and unknown where it cannot confirm. Paste it into a sheet called Lead list. Click the source links on five rows yourself. If two of the five are wrong, tighten the prompt and run it again.
steps:
  - title: Run the prompt
    text: Profile, fixed columns, rules
    icon: search
  - title: Get a sourced table
    text: A source URL per fact, "unknown" allowed
    icon: table
  - title: Paste into "Lead list"
    text: One Google Sheet
    icon: sheet
  - title: Spot-check 5 rows
    text: Click the source links yourself
    icon: mouse-pointer-click
    who: you
  - title: 2 of 5 wrong?
    text: Tighten the prompt and rerun
    icon: rotate-ccw
    who: you
takeaway: The list is ready when the facts you click hold up, not when the table looks full.
source: Lesson 1, Step 2
:::

## Step 3: Score the list with numbers

1. Add three columns: Fit, Signal and Score.
2. For each row, give Fit a number from 1 to 3. How well does it match your profile?
3. Give Signal a number from 0 to 2. How strong is the "Why now" sign?
4. Score is Fit plus Signal.
5. Sort by Score. Keep the top 20 to 30.

Thirty rows take about ten minutes by hand.

If your Google account has Gemini in Sheets, it can suggest a first pass with a formula like this:

```text
=AI("Based on this description, rate fit for a bookkeeping service for independent food truck owners from 1 (poor) to 3 (strong). Reply with the number only.", B2:F2)
```

Google says this formula can be wrong. Treat its numbers as a suggestion and change any that look off.

You should have a sorted list with your best prospects at the top.

:::figure
id: score
kind: bars
track: sales
eyebrow: Step 3 · Score with a formula
title: Score = Fit (1 to 3) + Signal (0 to 2)
alt: Example scores for four prospects. A two-truck taco operator that just posted a hiring ad scores 5, fit 3 plus signal 2. A single truck with a new catering menu scores 4. A single truck with no signal scores 2. A franchise truck is excluded with a score of 0. Sort by score and keep the top 20 to 30.
unit: score out of 5
items:
  - label: Two trucks, hiring post
    value: 5
    note: Fit 3 + Signal 2
    key: true
  - label: One truck, new catering menu
    value: 4
    note: Fit 3 + Signal 1
  - label: One truck, no signal
    value: 2
    note: Fit 2 + Signal 0
  - label: Franchise truck
    value: 0
    note: Marked EXCLUDE
    tone: muted
action: Sort by Score and keep the top 20 to 30. Treat any =AI() score as a first pass you override.
source: Lesson 1, Step 3
note: Illustrative prospects
:::

## Step 4: Know where the lines are

This step keeps you out of trouble.

:::figure
id: lines
kind: checklist
track: sales
eyebrow: Step 4 · Where the lines are
title: Five rules that keep the list clean
alt: Five rules. Public business contact details are fine. Personal cell numbers from data brokers are out. Scraping LinkedIn with bots or extensions is out, because its terms ban it. Bought email lists are out. Record the source of every contact. If you sell into the EU or UK, keep personal data minimal and ask a lawyer before scaling.
items:
  - title: Published business contact details
    text: A truck's contact email or form from its own site
    status: pass
  - title: Personal numbers from a data broker
    text: You do not need them
    status: no
  - title: Bots or extensions on LinkedIn
    text: Banned by LinkedIn's User Agreement. Read profiles by hand.
    status: no
  - title: Bought email lists
    text: They hurt sender reputation and skip consent
    status: no
  - title: A source for every contact
    text: '"From the contact page on your website."'
    status: pass
  - title: Selling into the EU or UK
    text: Keep personal data minimal and check with a lawyer before scaling
    status: ask
takeaway: Never send to an address you cannot trace to something the business published.
source: Lesson 1, Step 4
:::

- **Public business details only.** A truck's published contact email is fine. You do not need a personal cell number from a data seller.
- **Do not harvest LinkedIn.** LinkedIn's terms ban tools that collect names or act on the site for you. Read profiles yourself if you like, and add notes by hand.
- **Do not buy email lists.** They hurt your name as a sender. They often hold people who never agreed to anything.
- **Record the source.** If someone asks "where did you get my email?", you want a one-line answer: "From the contact page on your website."
- **Keep personal details to a minimum.** The EU and UK have stricter privacy rules. If you sell there, collect only business contact details and check with a lawyer before you grow.

:::warning
A research tool will sometimes invent an email address that "looks right", such as info@ plus the site name. Never send to an address you cannot trace to something the business published. Emails that bounce from guessed addresses hurt every email you send later.
:::

:::video
id: sales-l1-lines
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l1-lines.mp4
captions: /learn/video/ai-sales/sales-l1-lines.vtt
poster: /learn/video/ai-sales/sales-l1-lines.jpg
transcript: A fast list is no use if it gets your domain blocked or your account banned. Here are the lines. Public business information only. A truck's published contact email is fine. A personal cell number from a data broker is not. Don't scrape LinkedIn. Its terms ban bots and scrapers, so read profiles yourself and take notes by hand. Don't buy email lists, because they hurt your sender reputation. Record the source of every contact, so you can always say where you got an address. Keep personal data minimal, and check with a lawyer before you scale into the EU or UK. And watch for invented emails. If an address isn't on the business's own site, mark it unknown. One guessed address that bounces hurts every email you send after it. In the exercise, you'll build your first list.
:::

## Step 5: Keep the list alive

A lead list rots. Businesses close. Owners change. Emails stop working.

Set a monthly reminder. Run your research request again for new matches. Mark rows older than 90 days for a quick recheck.

:::try-it
Open any AI assistant that can search the web and paste: "Find 5 independent food trucks in [your city] with their website and a source link for each. Write 'unknown' for anything you cannot confirm." Click two of the links. Did the facts hold up?
:::

## If it goes wrong

- **The list is full of big chains.** Add them to the "Exclude" line and run it again.
- **Most emails say "unknown".** That is honest and fine. Use the contact form link, or look on the business's own site yourself.
- **The AI returns only ten rows.** Ask: "Find 20 more that are not already in the list."
- **Source links are dead or do not show the fact.** Delete those rows. Do not keep a fact you cannot trace.

:::checkpoint
Q: Your research assistant returns a prospect with the email "owner@smokeandsalttacos.com" but no source link. What should you do?
- [ ] Send to it, since that format is common
- [x] Mark it "unknown" and look for a published contact on the business's own site
- [ ] Ask the AI to confirm the email is real and trust its answer
Why: Guessed addresses bounce and hurt your sender reputation. Only use contact details you can trace to something the business published.
:::

:::takeaways
- Write a five-part profile and a "Why now" line before you research.
- Ask for fixed columns and a source for every fact, with "unknown" allowed.
- Score with simple numbers. Treat AI scores as a first pass.
- Public business details only. No LinkedIn harvesting. No bought lists.
:::

## Go deeper

- [Use the AI function in Google Sheets](https://support.google.com/docs/answer/15877199) - how the =AI() formula works and where it falls short
- [Collaborate with Gemini in Google Sheets](https://support.google.com/docs/answer/14356410) - sorting, filters and formulas from the side panel
- [CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - the FTC rules your emails must follow
- [LinkedIn: Prohibited software and extensions](https://www.linkedin.com/help/linkedin/answer/a1341387) - what LinkedIn bans
