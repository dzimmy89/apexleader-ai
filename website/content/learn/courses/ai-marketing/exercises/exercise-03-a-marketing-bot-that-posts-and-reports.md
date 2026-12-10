---
module: 1
lesson_number: 3
course: ai-marketing
template: v3
---

# Exercise 3: Hire Your Marketing Bot

:::key-concept
At the end you have a Marketing Bot with a written job and limited logins. It queues only the posts you approved, as drafts. It also writes you a weekly report. If you do not have Grok Bot yet, you finish with the full setup written down and ready to paste.
:::

**Time:** 40 minutes · **You'll need:** Grok Bot (on the Grok Premium plan or higher, or an older Cursor or SuperGrok plan), or Dots or Duet as a fallback, a scheduling tool with an approval step, your content calendar from Exercise 1 · **Builds on:** Lesson 3

:::video
id: mkt-ex3-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-marketing/mkt-ex3-setup.mp4
captions: /learn/video/ai-marketing/mkt-ex3-setup.vtt
poster: /learn/video/ai-marketing/mkt-ex3-setup.jpg
transcript: One Bot, three logins, and a may-not list it can't talk its way around. Let's hire your Marketing Bot. In this exercise you'll set it up, run it once, and schedule it. Write an access table: every tool, the account the Bot uses, its role, and whether it can publish. That last column must say no. Create a marketing email for the Bot, give it a draft-only scheduler seat, and share one calendar sheet. Create the Bot, paste the job description, and keep the may-not list intact. Add Ask first rules. When it reaches a login, take over and type the password yourself. Then run the daily job once, and check every queued draft against the sheet, word for word. Get the first brief, open two of its links, and confirm the numbers. Then save the skills and the two routines. So: can any role you gave it publish? Pause here and hire your Bot.
:::

## Warm-up

:::checkpoint
Q: You run a Marketing Bot and an Expense Bot on the same Grok Bot account. The Expense Bot is logged into your bank's website. What is true?
- [ ] The Marketing Bot can't see the bank session because Bots are separate
- [x] The Marketing Bot could reach the bank session too, because all Bots share one computer and its logins
- [ ] It doesn't matter as long as Auto-review is on
Why: SpaceXAI's docs say the isolation boundary is your account, not the Bot. Keep money tools off any account that runs a public-facing Bot.
:::

## Steps

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 3 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with an approved calendar and no one to queue it. You finish with a Marketing Bot on its own small logins that can't publish, Ask first rules on, one hand run checked word for word, a first weekly brief with linked numbers, and two saved routines.
before:
  label: Where you start
  title: An approved calendar, nobody to run it
  items:
    - Approved rows waiting to be queued by hand
    - No access table, no bot
after:
  label: What you'll have
  title: A Marketing Bot that can't publish
  items:
    - An access table where every "Can publish?" is No
    - Ask first rules on anything public
    - One hand run checked word for word
    - A first brief, and two routines saved
source: Exercise 3
:::

1. **List the access.** Write a table: Tool | Account the Bot uses | Role | Can publish? (must be No) | How you will remove it. Include your scheduler, the calendar sheet and read-only stats. Nothing else.

2. **Create the logins.** Set up a marketing email address for the Bot. Invite it to your scheduler in a draft role and turn on the approval step. Share only the `Content Calendar` sheet with it.

3. **Create the Bot.** In Grok Bot, make a Bot named `Marketing Bot`. Paste the job description from Lesson 3 with your tools, time zone and channels. Keep the "You may not" list as it is.

4. **Set the rules.** Open Settings, then General, then Auto-review. Add Ask first rules for publishing, sending messages, replying, deleting, buying and changing account settings.

5. **Sign in safely.** When the Bot reaches a login, use Takeover to type the password yourself. Never paste a password into the chat.

6. **Run it once by hand.** Make sure three rows in the next three days are `approved`. Then ask:

   ```text
   Run your daily job once now. Queue the next 3 days of approved rows as drafts
   in [scheduler]. Do not publish. Then show me what you queued and the sheet rows
   you changed.
   ```

   You should see three drafts in your scheduler and nothing published.

7. **Check the drafts.** Compare each one with the sheet, word for word.

8. **Get the first report.** Ask for the weekly brief in the Lesson 3 format, with a link for every number. Open two links and check the numbers match.

9. **Save and schedule.** Ask it to save both jobs as skills. Create two routines: weekdays at 8:00 AM and Mondays at 9:00 AM. Use Test run on each.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 3 · route map
title: Your 40 minutes, step by step
alt: Four minutes for the access table, eight to create the logins, five to create the bot, four for Ask first rules, three to sign in through Takeover, eight to run it once by hand and check every draft, and eight to get the brief and save skills and routines.
steps:
  - title: List the access
    text: Every "Can publish?" must be No
    time: 4 min
    who: you
  - title: Create the logins
    text: Scheduler seat, one sheet, viewer analytics
    time: 8 min
  - title: Create the bot
    text: The Lesson 3 job, "You may not" intact
    time: 5 min
  - title: Set Ask first rules
    text: Publish, send, reply, delete, buy, settings
    time: 4 min
  - title: Sign in through Takeover
    text: Never a password in chat
    time: 3 min
    who: you
  - title: Run it once by hand
    text: Check each draft word for word
    time: 8 min
    who: you
  - title: Brief, skills, routines
    text: Open two links, check the numbers
    time: 8 min
source: Exercise 3, steps 1 to 8
note: No access yet? Save the spec
:::

## If you get stuck

- **You have no Grok Bot access.** Save the job description, access table and report format in your `Marketing` project. That is your setup, ready for later.
- **The Bot can publish.** Its scheduler role is too high. Drop it to a draft or contributor role.
- **A draft differs from the sheet.** Tell the Bot: "Use the approved text exactly. Change nothing."

## Done when

- [ ] Your access table lists every tool, and no role can publish, send or spend
- [ ] Three approved posts are queued as drafts awaiting your click, matching the sheet exactly
- [ ] You have one weekly brief with linked sources, and you spot-checked two numbers
- [ ] Both routines exist and passed a Test run (or your spec is saved and ready)

:::example
title: See an example result
Here is the Marketing Bot setup for the sample business, Rolling Ledger, after its first hand run.

:::video
id: mkt-ex3-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-marketing/mkt-ex3-reveal.mp4
captions: /learn/video/ai-marketing/mkt-ex3-reveal.vtt
poster: /learn/video/ai-marketing/mkt-ex3-reveal.jpg
transcript: For Rolling Ledger, the Bot's first run queued three posts, and published none. Here's the example. The access table has four lines: a Buffer contributor seat that needs approval, editor access to one calendar sheet, a viewer role on LinkedIn page analytics, and a viewer role in Google Analytics. Every can-publish cell says no. The first hand run found three approved rows in the next three days, Monday, Wednesday and Friday, and queued all three as drafts. Each matched the sheet word for word, and all three rows now say queued. The first brief covered four posts: twelve hundred forty reach, thirty-eight clicks and nine comments. The best performer was how I close a client's month in forty minutes, with twenty-two clicks. The founder opened two linked numbers, and both matched. Both routines passed a test run: weekdays at eight, and Mondays at nine.
:::

:::figure
id: result
kind: stats
track: marketing
eyebrow: Example result · Rolling Ledger
title: The Marketing Bot's first run
alt: Rolling Ledger's Marketing Bot uses four logins, Buffer, the calendar sheet, LinkedIn analytics and Google Analytics, and none can publish. The first hand run queued 3 drafts that matched the sheet word for word and published nothing. The first brief reported 1,240 reach, 38 clicks and 9 comments.
items:
  - value: 4 / 0
    label: Logins, and how many can publish
    note: Buffer contributor, one sheet, LinkedIn analyst, GA viewer
    key: true
  - value: 3 / 0
    label: Drafts queued, posts published
    note: All three matched the sheet word for word
  - value: 1,240
    label: Reach in the first brief
    note: 38 clicks and 9 comments, each linked to its source
source: Exercise 3, example result
note: Example numbers
:::

| Tool | Account the Bot uses | Role | Can publish? | How to revoke |
|---|---|---|---|---|
| Buffer | marketing@rollingledger.com | Contributor, posts need approval | No | Remove the seat in Buffer |
| Content Calendar sheet | marketing@rollingledger.com | Editor on this one file | No | Remove sharing on the sheet |
| LinkedIn page analytics | marketing@rollingledger.com | Analyst (view only) | No | Remove the page role |
| Google Analytics | marketing@rollingledger.com | Viewer | No | Remove the user |

**First hand run:** three approved rows (Monday, Wednesday, Friday) queued as Buffer drafts. All three matched the sheet word for word, and their Status now says `queued`.

```text
WEEKLY BRIEF (first one, week of Oct 26)
1. Published: 4 LinkedIn posts. Reach 1,240, clicks 38, comments 9 (linked to LinkedIn analytics)
2. Best: "How I close a client's month in 40 minutes" (22 clicks). Worst: "What to
   gather in January" (3 clicks): posted on a Friday evening.
3. Calendar health: 9 approved rows in the next 14 days, 1 row needs info (no link)
4. AI visibility: no change since the November 2 check
5. Recommendations (needs your decision): move tax posts to Tuesday mornings; add a
   link to the answer page in the Wednesday post; write the missing link for Nov 13
Founder's spot-check: reach and clicks both matched LinkedIn analytics.
Routines: daily queue, weekdays 8:00 AM; weekly brief, Mondays 9:00 AM. Both passed Test run.
```

A patio builder's Bot would do the same job for a Facebook page: queue the approved job photos and captions as drafts for the owner to post.
:::

:::coached
**For 1-on-1 coaching clients.** Run the Bot on your real channels for a week:

1. Add a second channel and a reformatting rule for it (length, hashtags, link placement).
2. Add an event-driven check: when a post gets a comment, the Bot drafts a suggested reply in the conversation for you, and never posts it.
3. Keep a log of every correction you made to the Bot's work during the week.

**Bring to your session:** your access table, the week's queued drafts, two weekly briefs and your correction log.

**Your coach will:**
- Review your access table and Auto-review rules for gaps
- Turn your correction log into new lines in the Bot's job description
- Decide with you whether the Bot has earned any more scope
:::
