---
module: 2
lesson_number: 6
course: ai-sales
template: v2
checked: 2026-12
pairs: ai-sales/1, get-found/2
---

# Lesson 6: Prospect With a Research Agent

:::video
id: sales-l6-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l6-overview.mp4
captions: /learn/video/ai-sales/sales-l6-overview.vtt
poster: /learn/video/ai-sales/sales-l6-overview.jpg
transcript: In lesson one, a chat assistant found thirty businesses, slowly, with lots of unknowns. A dedicated research agent does it faster, with contact details and a reason for each row. This is AI Sales, lesson six: prospect with a research agent. In this lesson: plays, the prompt, spending credits, checking sources, and moving the keepers into your lead list. Origami turns a plain-English description of your buyer into a table of real businesses, from live sources like maps, review sites and licenses. It's strongest on local businesses, like food trucks. Start with one signal play, built around a why-now event, like a job post or a new location. Write the prompt from your customer profile, and save it. Search first, then pay for contacts only on the rows you keep. Spot-check five rows. Then import the keepers with their source. First, plays.
:::

:::key-concept
A research agent such as Origami turns a plain-English description of your buyer into a table of real businesses, each with contact details and the reason it showed up. It does in minutes what Lesson 1 had you do by hand. Your job doesn't change: write a sharp profile, check the sources, and decide who makes the list.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 6 of 9
title: From a slow chat list full of "unknown" to sourced leads in minutes
alt: In Lesson 1 a chat assistant built the list slowly and often wrote unknown for contacts. This lesson picks one Origami play, builds a saved prompt from your customer profile, spends credits only on the rows you keep, spot-checks five sources and moves the keepers into your Lead list. You finish with a sourced, scored batch that feeds the same sheet as every other tool.
start:
  title: Slow and "unknown"
  text: A chat assistant took an afternoon and missed most contacts.
steps:
  - title: One signal play
    text: A why-now event to write about
  - title: A saved prompt
    text: Include, Signal, Exclude, sources
  - title: Search, prune, enrich, check
    text: Pay only for keepers
end:
  big: 1 list
  text: Origami rows land in your Lead list with a Source tool column, scored like every other lead.
source: AI Sales, Lesson 6
:::

## What you'll be able to do

- Explain what Origami's research agents and "plays" do, and when they beat a chat assistant
- Turn your Lesson 1 ICP into one prompt that returns a usable, sourced lead table
- Spend credits on the leads you want, not on loose searches
- Move the best rows into your Lead list sheet without losing the source trail

## Why this matters

In Lesson 1 you asked a chat assistant to find 30 businesses. It worked, but it was slow, and the assistant often wrote "unknown" for contact details. Dedicated prospecting tools close that gap: they search many sources at once, look up verified emails and phone numbers, and return the same columns every time. The risk is the same as with any agent. A fast tool with a vague brief fills your sheet with the wrong people quickly. This lesson keeps the speed and keeps your standards.

## Meet Origami

Origami (origami.chat) is a Y Combinator startup founded in 2024. You describe who you sell to, and its research agents search live sources (Google Maps, Yelp, state license boards, LinkedIn, job boards and company websites), remove duplicates, and return a structured table: business name, owner or decision-maker, email, phone, and the signal that made each lead relevant. Origami says contacts are "researched across 50+ sources, verified with 10+ providers."

Independent reviewers note that Origami is strongest on local and offline businesses (food trucks, salons, trades, home services) because it crawls maps, review sites and license boards rather than relying on one database. That makes it a good fit for the sample business in this course: bookkeeping for independent food truck owners.

**Pricing, as of December 2026.** Origami's pricing page lists three plans, each with a 7-day free trial: Starter at $99 a month ($165 of usage, about 400 people reached a month), Pro at $299 and Max at $499. Verified emails cost about 7 cents each and verified phone numbers about 33 cents, and you aren't charged when no match is found. Older pages and third-party reviews list different tiers, so check the [current pricing](https://origami.chat/pricing) before you buy. A free plan has existed with tight limits (no export, no contact details), which is enough to see how searches work but not to build a real list.

## Step 1: Understand plays

Origami organizes prospecting into **plays**. Its own definition: a play is "one way of getting customers." When you enter your website, it suggests plays for you, and you can describe your own. The play types it lists include:

| Play type | What it finds | Rolling Ledger example |
|---|---|---|
| Buying signals | Businesses with a recent event: hiring, a new location, funding, new reviews, a job change | Food trucks posting a job for a second line cook |
| New market | Businesses matching a plain-English description | Food truck owners in Austin and Denver with 1 to 10 staff |
| Website visitors | Companies that visited your site | Truck owners who read your pricing page last week |
| Conversations | People publicly asking for what you sell | Food truck owners asking in forums how to handle bookkeeping |
| Your network | People you're already connected to | Past clients and contacts who own food trucks |

Start with one signal play. A list built around a "why now" event gives you a reason to write, which is the hardest part of a cold message.

:::figure
id: plays
kind: cards
track: sales
eyebrow: Step 1 · Plays
title: A play is one way of getting customers
alt: Origami lists five kinds of play, each with a Rolling Ledger example. Buying signals finds food trucks posting a job for a second line cook. New market finds owners in Austin and Denver with 1 to 10 staff. Website visitors finds truck owners who read your pricing page. Conversations finds owners asking in forums about bookkeeping. Your network finds past clients who own trucks. Start with one signal play.
items:
  - title: Buying signals
    text: Trucks posting a job for a second line cook
    icon: zap
    tag: Start here
    key: true
  - title: New market
    text: Owners in Austin and Denver with 1 to 10 staff
    icon: map
  - title: Website visitors
    text: Truck owners who read your pricing page last week
    icon: eye
  - title: Conversations
    text: Owners asking in forums how to handle bookkeeping
    icon: message-circle
  - title: Your network
    text: Past clients and contacts who own food trucks
    icon: users
takeaway: A list built around a why-now event gives you a reason to write, the hardest part of a cold message.
source: Origami, plays. Lesson 6, Step 1
note: Rolling Ledger examples
:::

## Step 2: Write the prompt from your ICP

Origami takes plain English, but it is literal, and reviewers report that similar prompts can return different results. So write the prompt once, save it, and reuse it. Build it straight from your Lesson 1 profile:

```text
Find independent single-truck and multi-truck owners in the Austin, TX
and Denver, CO metro areas.

Include: 1 to 10 staff, one or two locations, owner-operated.
Signal: posted a job for a line cook or cashier in the last 60 days, OR opened
a new location in the last 6 months.
Exclude: franchise locations, restaurant groups, catering companies, chains with
more than 3 locations.

For each business return: business name, city, website, owner or manager
name, business email, the signal and its date, and a source link for each.
```

Run it and read the first 10 rows before you let it fetch more. If three of the first ten are franchises or restaurant groups, tighten the Exclude line and run it again. This costs less than cleaning a list of 200.

:::figure
id: prompt
kind: annotated
track: sales
eyebrow: Step 2 · The saved prompt
title: Your Lesson 1 profile, written for a literal researcher
alt: The Origami prompt has four parts. Who and where names independent single and multi-truck owners in Austin and Denver. Include adds 1 to 10 staff and owner-operated. Signal asks for a job post in the last 60 days or a new location in 6 months. Exclude removes franchises, restaurant groups, catering companies and chains over 3 locations. Return asks for fixed columns with a source link for each.
file: origami-prompt.txt
code: |
  Find independent truck owners in Austin and Denver.  [1]
  Include: 1 to 10 staff, owner-operated.  [2]
  Signal: a line cook or cashier job in the last 60 days,  [3]
    OR a new location in the last 6 months.
  Exclude: franchises, restaurant groups, catering, chains over 3.  [4]
  Return: name, city, site, owner, email, signal and date, a source each.  [5]
notes:
  - title: Who and where
    text: Straight from your profile
  - title: Include
    text: Size signals from Lesson 1
  - title: Signal
    text: The why-now event, with a time window
  - title: Exclude
    text: "3 franchises in the first 10 rows? Tighten this line and rerun."
  - title: Return
    text: Fixed columns, and a source link for every fact
action: Read the first 10 rows before fetching more. Save the prompt. Similar prompts can return different results.
source: Lesson 6, Step 2
:::

:::warning
Origami pulls from sources that include LinkedIn. That's Origami's arrangement with its data sources, and it's covered by your agreement with Origami. It doesn't change the rule from Lesson 1: don't point your own bots or browser extensions at LinkedIn to scrape profiles.
:::

:::video
id: sales-l6-prompt
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l6-prompt.mp4
captions: /learn/video/ai-sales/sales-l6-prompt.vtt
poster: /learn/video/ai-sales/sales-l6-prompt.jpg
transcript: Origami takes plain English, but it's literal, and similar prompts can return different results. So write the prompt once, save it, and reuse it. Build it from your customer profile in four parts. Find: who and where, like independent food truck owners in Austin and Denver. Include: the size, one to ten staff, owner-operated. Signal: the why-now event, like a job post for a line cook in the last sixty days, or a new location in the last six months. And exclude: franchises, restaurant groups, catering companies and chains. Ask for each business's name, city, website, owner, business email, the signal and its date, with a source link for each. Then read the first ten rows before you fetch more. If three are wrong fits, tighten the exclude line and run it again. A saved prompt is how you get the same quality next month. Next: spending credits on purpose.
:::

## Step 3: Spend credits deliberately

Prospecting tools charge for contact lookups. Reviewers report that Origami charges for found emails and phones (phones cost several times more than emails) and nothing when no match is found. That makes three habits worth keeping:

1. **Search first, enrich second.** Review the matched businesses, delete poor fits, then ask for contact details on the rows you kept.
2. **Skip phones by default.** You won't cold call in this course. Add phones only for leads that have replied.
3. **Cap the first run.** Ask for 30 rows, not 300. You're testing the prompt, not filling a quarter's pipeline.

Write down what you spent on each run. In Lesson 9 you'll compare cost per reply across every channel, and you can't do that without the numbers.

:::figure
id: credits
kind: flow
track: sales
eyebrow: Step 3 · Spend credits deliberately
title: Search first, enrich second
alt: Contact lookups cost credits, and reviewers report phones cost several times more than emails and no-match lookups cost nothing. So cap the first run at 30 rows, prune franchises and poor fits, ask for emails only on the rows you kept, and skip phones unless a lead has replied. Write down what each run cost, because Lesson 9 compares cost per reply across channels.
steps:
  - title: Search 30 rows
    text: You are testing the prompt
    icon: search
  - title: Prune poor fits
    text: Delete them before paying for anything
    icon: scissors
    who: you
  - title: Enrich emails for keepers
    text: Only the rows you kept
    icon: mail
  - title: Skip phones
    text: Phones cost several times more. Add them after a reply.
    icon: phone-off
  - title: Log the cost
    text: Lesson 9 needs cost per reply
    icon: receipt
    who: you
source: Lesson 6, Step 3. Third-party reviews of Origami pricing
:::

## Step 4: Check the sources

A verified email is more likely to be real. It isn't necessarily one the business chose to publish. Keep the Lesson 1 standard:

- Open five rows at random and click the source links. Does the signal (job post, new location) really exist, and is it recent?
- Prefer emails the business published on its own website or listing. Mark the source of each email in a column.
- Remove personal details you don't need: home addresses, personal cell numbers, family names.
- If you sell into the EU or UK, collect only business contact details and check the privacy rules before you email anyone.

If two of the five spot-checks fail, the list isn't ready. Fix the prompt and rerun.

:::figure
id: checks
kind: checklist
track: sales
eyebrow: Step 4 · Check the sources
title: Verified is not the same as published
alt: Spot-check five random rows. Confirm each signal is real and recent by clicking its source. Prefer emails the business published itself and record where each came from. Remove home addresses, personal cell numbers and family names. For EU or UK prospects, keep to business details and check privacy rules. Two failures in five means fix the prompt and rerun.
items:
  - title: The signal is real and recent
    text: Click the job post or new-location source
    status: check
  - title: Email published by the business
    text: Record where each email came from
    status: pass
  - title: Home addresses, personal cells, family names
    text: Remove what you do not need
    status: no
  - title: EU or UK prospects
    text: Business contact details only. Check privacy rules first.
    status: ask
takeaway: 2 of 5 spot-checks fail? The list is not ready. Fix the prompt and rerun.
source: Lesson 6, Step 4
:::

:::video
id: sales-l6-credits
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l6-credits.mp4
captions: /learn/video/ai-sales/sales-l6-credits.vtt
poster: /learn/video/ai-sales/sales-l6-credits.jpg
transcript: Prospecting tools charge for contact lookups, and phones cost several times more than emails. So spend in three moves. Search first, enrich second: review the matched businesses, delete the poor fits, and only then ask for contact details on the rows you kept. Skip phones by default. You won't cold call in this course, so add a phone only for a lead who has replied. And cap the first run at thirty rows, not three hundred. You're testing the prompt, not filling a quarter's pipeline. Write down what each run cost, because in lesson nine you'll compare cost per reply across every channel. Then check the sources. Open five rows at random. Is the signal real, and recent? Did the business publish that email itself? Remove personal details you don't need, like home addresses and personal cell numbers. If two of the five fail, fix the prompt and rerun. In the exercise, you'll run your first play.
:::

## Step 5: Move the keepers into your Lead list

Origami saves searches as workspaces you can export to CSV or push to a CRM (it names Salesforce, HubSpot and Attio). For this course, export to CSV and import into your existing Lead list sheet, so every tool feeds the same place:

:::figure
id: merge
kind: flow
track: sales
eyebrow: Step 5 · Into your Lead list
title: Every tool feeds the same sheet
alt: Export the kept Origami rows to CSV and copy matching columns into Lead list. Tag each with Source tool Origami and the play name, score it with the Lesson 1 formula and check it against Do not contact. Then every agent reads one list, and you can always say where a lead came from.
steps:
  - title: Export kept rows
    text: CSV
    icon: file-down
  - title: Copy into Lead list
    text: Via a new tab, matching columns
    icon: sheet
  - title: Tag the source
    text: '"Origami" plus the play name'
    icon: tag
  - title: Score it
    text: Fit 1 to 3 + Signal 0 to 2
    icon: calculator
  - title: Check Do not contact
    text: Every new row
    icon: ban
    who: you
source: Lesson 6, Step 5
:::

1. Export the kept rows.
2. Paste them into a new tab, then copy the matching columns into "Lead list."
3. Add a **Source tool** column and write "Origami" on each row, plus the play name.
4. Score each row with the Lesson 1 formula (Fit 1 to 3, plus Signal 0 to 2).
5. Check every new row against your Do not contact tab.

Now your Sales Bot, your CRM keeper and the sequences in Lesson 7 all read from one list, and you can always answer "where did this lead come from?"

:::try-it
Write the Include, Signal and Exclude lines for your own business in three sentences. Then read them as if you were a literal-minded researcher. What would you wrongly include? Add that to Exclude.
:::

:::checkpoint
Q: Origami returns 30 food trucks. Before paying for contact details, what should you do first?
- [ ] Enrich all 30 with emails and phones so nothing is missed
- [x] Review the matches, delete poor fits, then enrich only the rows you kept
- [ ] Export all 30 to your CRM and clean them up later
Why: Contact lookups cost credits. Removing franchises and wrong-fit businesses first means you only pay for leads you would actually contact.
:::

:::takeaways
- A play is one way of getting customers. Start with one signal play.
- Build the prompt from your Lesson 1 ICP, save it, and reuse it
- Search first, enrich second, skip phones, and cap the first run
- Spot-check five sources; record the source tool and play on every row
:::

## Go deeper

- [Origami](https://origami.chat/) - plays, data sources and current plans
- [What is Origami?](https://origami.chat/blog/what-is-origami-ai-prospecting-tool-review-2026) - Origami's own overview of sources, workspaces, exports and CRM options
- [FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - the rules your list will be emailed under
