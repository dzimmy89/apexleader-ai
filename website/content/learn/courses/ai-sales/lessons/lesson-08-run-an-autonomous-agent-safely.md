---
module: 2
lesson_number: 8
course: ai-sales
template: v2
checked: 2026-12
---

# Lesson 8: Run an Autonomous Agent Safely

:::video
id: sales-l8-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l8-overview.mp4
captions: /learn/video/ai-sales/sales-l8-overview.vtt
poster: /learn/video/ai-sales/sales-l8-overview.jpg
transcript: Some outbound agents are built to run without you. Give them a website and a budget, and they pick audiences, write, send and follow up. This is AI Sales, lesson eight: run an autonomous agent safely. In this lesson: four settings before the first send, pruning audiences, reviewing drafts, a one-day test you log yourself, and a clear decision. Explee sends from its own pre-warmed mailboxes, at about four cents an email, with a daily budget and no subscription. Testers liked the emails. They also found Autopilot on by default, emails signed with a made-up name, and many stale contacts. None of that means don't use it. It means set it up on purpose. Turn Autopilot off, cap the budget, use your real name, and switch on one audience. Then run one day, and work out your cost per reply by hand. First, the four settings.
:::

:::figure
id: testers
kind: checklist
track: sales
eyebrow: What testers found
title: Useful, and worth setting up deliberately
alt: Hands-on testers found Explee the most hands-off outbound tool they had tried, with emails good enough to answer. They also found Autopilot on by default, emails signed with a made-up name, replies routed through a domain Explee controls, many replies from stale contacts with no bounce data in the dashboard, weak results outside English-speaking markets and billing complaints on Trustpilot, some refunded.
items:
  - title: Emails good enough to answer
    text: The most hands-off outbound tool testers had tried
    status: pass
  - title: Autopilot on by default
    text: Drafting and sending start without you
    status: fail
  - title: Signed with a made-up name
    text: Not the user's own
    status: fail
  - title: Many stale contacts
    text: People who left, businesses that closed. No bounce data shown.
    status: fail
  - title: Outside English-speaking markets
    text: Weaker results, no local sender name
    status: ask
  - title: Billing complaints
    text: Cancellation and unexpected charges, some refunded
    status: ask
source: Hands-on reviews and Trustpilot, as summarized in Lesson 8
:::

:::key-concept
Explee (launched as AutoGTM) is a cold email agent built to run without you: give it a website and a budget, and it picks audiences, finds contacts, writes, sends, follows up and handles replies. That makes it the fastest way to test a new audience, and the easiest way to send something you'd never approve. Change four settings before the first send, keep the budget small, and log what comes back yourself.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 8 of 9
title: From an agent that sends on its own to a capped test you control
alt: Explee arrives with Autopilot on, a made-up sender name and audiences you did not choose. The lesson changes four settings before the first send, prunes the suggested audiences to one, reviews the first 10 drafts, runs a capped one-day test with your own log and then decides to keep testing, fix and retest, or stop. You finish knowing your cost per positive reply from your own numbers.
start:
  title: Autopilot on
  text: A made-up sender, several audiences, sending before you read a word.
steps:
  - title: Four settings first
    text: Autopilot off, cap, real sender, one audience
  - title: Prune and review
    text: One segment, 10 drafts read
  - title: One capped day, your own log
    text: Then keep, fix or stop
end:
  big: $ / reply
  text: Cost per positive reply, worked out by hand from your own Test log.
source: AI Sales, Lesson 8
:::

## What you'll be able to do

- Describe what Explee automates and where it differs from Origami and your Sales Bot
- Change the four settings that keep it from sending unseen, under someone else's name
- Prune its suggested audiences down to one you can judge
- Run a capped one-day test and work out cost per reply from your own log

## Why this matters

Everything so far in this course has kept you in the loop: drafts wait for you, and you or an approval step decides what goes out. Fully autonomous outbound agents are the next step the market is pushing, and they are useful when you want to find out quickly whether an audience responds at all. They are also where the most avoidable mistakes happen: messages going out under a name you didn't choose, to contacts who left their jobs last year, before you've read a word. Learning to run one safely is a skill you'll reuse on every autonomous agent you try.

## Meet Explee

Explee is a London company that started as a search engine for B2B companies and decision-makers. In May 2026 it made its outbound agent, **AutoGTM**, publicly available. The agent is now sold simply as Explee (its site says "AutoGTM is now Explee"), so older reviews and videos use the AutoGTM name. The workflow:

1. You paste your domain. Explee reads your site and suggests audience segments, each with a fit score.
2. Its agents find matching companies and people in Explee's database and verify emails.
3. It writes a personalized email for each prospect.
4. It sends from **Explee's own pre-warmed mailboxes, not your company domain**, so you don't set up domains, DNS or warmup. Explee says it pauses a mailbox automatically if it gets blocklisted or bounces too much.
5. It follows up on a schedule, sends your booking link when a lead asks for a call, and puts replies in an inbox tab. A dashboard shows each audience as Scaling, Working or Paused, with cost per lead, and the agent shifts budget toward the campaigns with the lowest cost per lead.

:::figure
id: loop
kind: flow
track: sales
eyebrow: Meet Explee
title: The whole cold email loop, run by the agent
alt: Explee's workflow. You paste your domain and it suggests audience segments with fit scores. It finds matching companies and people and verifies emails. It writes a personalized email for each. It sends from Explee's own pre-warmed mailboxes, not your domain. It follows up, sends your booking link when asked, puts replies in an inbox tab and shifts budget toward the lowest cost per lead.
steps:
  - title: Paste your domain
    text: It suggests segments with fit scores
    icon: globe
  - title: Find and verify
    text: Companies and people in its database
    icon: search
  - title: Write each email
    text: Personalized per prospect
    icon: pencil
  - title: Send from its mailboxes
    text: Pre-warmed, not your domain
    icon: send
  - title: Follow up and route replies
    text: Booking link, inbox tab, budget shifts
    icon: inbox
takeaway: Every step can run without you. That is the speed, and the risk.
source: Explee. Launch coverage of AutoGTM, May 2026
:::

**Pricing, as of November 2026:** finding leads is free, and you pay about $0.04 per email sent, with a daily budget you set and no subscription. New accounts get $30 in free credits, which Explee says covers roughly the first 750 emails. After that your card is charged for sent emails, usually in batches of $5 or more. Launch coverage quoted $0.03 per email, so check [Explee](https://explee.com/) for current pricing.

**What testers found.** Hands-on reviews describe Explee as the most hands-off outbound tool they'd tried, with emails good enough that one tester said they'd have answered some themselves. They also reported:

- An **Autopilot** toggle that was **on by default**, so drafting and sending start without you
- Emails **signed with a name the tool made up**, not the user's own
- Replies routed through a separate domain that Explee controls
- Many replies from **stale contacts** (people who'd left, businesses that had closed), and no bounce data in the dashboard
- Weak results outside English-speaking markets, and no way to change the sender name to a local one
- Billing complaints on Trustpilot about cancellation and unexpected charges, some of which Explee refunded

None of that means "don't use it." It means set it up deliberately.

## Step 1: Change four settings before the first send

Do these in the first session, before you let a single email go out. Screenshot each one.

| # | Setting | Change it to | Why |
|---|---|---|---|
| 1 | Autopilot | **Off** | So you review drafts before anything sends |
| 2 | Daily budget | **$10 to $30** | Caps the damage if the audience or message is wrong |
| 3 | Sender name and signature | **Your real name, business and postal address** | CAN-SPAM bans misleading header and "from" information, and requires a postal address and opt-out in every email |
| 4 | Audiences switched on | **One** | You can only judge results you can attribute |

If you can't find a way to turn Autopilot off or set your real name, stop and contact Explee support before you top up any money. A tool that can't do those two things doesn't belong in this course's system.

:::warning
Explee's mailboxes send on your behalf, but the emails promote your business, so you're responsible for them under CAN-SPAM. Check that every draft includes a working opt-out and your postal address. If it doesn't, add them to the template before you send anything.
:::

:::figure
id: settings
kind: table
track: sales
eyebrow: Step 1 · Before the first send
title: Four settings, each with a screenshot
alt: Before the first send, turn Autopilot off so you review drafts, set a 10 to 30 dollar daily budget to cap the damage, use your real name, business and postal address because CAN-SPAM bans misleading sender details, and switch on one audience so you can attribute results. If you cannot do the first or third, stop before you pay.
columns: Setting | Change it to | Why
rows:
  - Autopilot | Off | You review drafts before anything sends
  - Daily budget | $10 to $30 | Caps the damage if it is wrong
  - Sender and signature | Your real name, business, address | CAN-SPAM bans misleading "from" info
  - Audiences on | One | You can only judge what you can attribute
highlight: Autopilot
takeaway: Can't turn Autopilot off or set your real name? Stop and contact support before you top up.
source: Lesson 8, Step 1. FTC CAN-SPAM guide
:::

## Step 2: Prune the audiences

Explee suggests segments from your website. For Rolling Ledger it might suggest "independent food trucks," "taco truck owners," "restaurant groups" and "event caterers." Fit scores are the tool's guess, not evidence.

:::figure
id: prune
kind: funnel
track: sales
eyebrow: Step 2 · Prune the audiences
title: Four suggested segments down to one you can judge
alt: For Rolling Ledger, Explee might suggest four segments, independent food trucks, taco truck owners, restaurant groups and event caterers. Delete anything the Lesson 1 profile disqualifies, keep the single segment closest to your best Lesson 6 leads, and read 10 sample prospects. If more than two are wrong, edit the description and look again. Test in your own country first.
sources:
  - label: Explee's suggestions
    icon: sparkles
stages:
  - n: 4
    label: Suggested segments
    note: Fit scores are the tool's guess, not evidence
  - n: 3
    label: After your disqualifiers
    note: Restaurant groups removed
  - n: 1
    label: Switched on
    note: Closest to your best Lesson 6 leads
action: Read 10 sample prospects. More than two wrong? Edit the segment and look again.
source: Lesson 8, Step 2
note: Illustrative Rolling Ledger segments
:::

1. Delete anything your Lesson 1 profile disqualifies (restaurant groups, franchises).
2. Keep the single segment closest to your best Lesson 6 leads.
3. Read 10 sample prospects from it. If more than two are wrong (wrong industry, wrong size, a chain), edit the segment description and look again.
4. Stick to your own country for the first test. Outside the US, consent rules for cold email are often stricter, and testers saw weaker data.

:::video
id: sales-l8-settings
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l8-settings.mp4
captions: /learn/video/ai-sales/sales-l8-settings.vtt
poster: /learn/video/ai-sales/sales-l8-settings.jpg
transcript: Change four settings before a single email goes out, and screenshot each one. One: Autopilot off, so you review drafts before anything sends. Two: a daily budget of ten to thirty dollars, which caps the damage if the audience or the message is wrong. Three: your real name, your business and your postal address as the sender and signature. The law bans misleading From information, and requires an address. Four: one audience switched on, because you can only judge results you can attribute. If you can't turn Autopilot off, or can't set your real name, stop, and contact support before you top up any money. Then prune the audiences it suggests. Delete anything your profile disqualifies, like restaurant groups. Keep the one segment closest to your best leads, read ten sample prospects, and if more than two are wrong, edit the description. Start in your own country. Next: the drafts and the test.
:::

## Step 3: Review the first 10 drafts

With Autopilot off, read the first 10 drafts the way you read your Sales Bot's work in Lesson 2:

1. Is every detail about the prospect true? Spot-check three against their website.
2. Is the offer described correctly? Testers reported agents misdescribing offers.
3. Is the sender your real name, with your address and opt-out line?
4. Does it make any claim about results? Remove it.

Edit what needs editing, and approve only what you'd sign yourself.

## Step 4: Run one day and log it yourself

Set the budget, switch on one campaign, and let it send one day's budget. Then keep your own **Test log** tab, because the dashboard won't show everything:

```text
Date | Audience | Emails sent | Spend | Replies | Positive replies | Opt-outs | Bounced or stale | Notes
```

"Bounced or stale" counts replies like "she left the company" or "we closed," plus any bounce notices you can see. Testers found this was most of the replies on some campaigns, and it tells you how fresh the data is.

Work out **cost per positive reply** by hand: spend divided by positive replies. If there are none yet, write "none yet" rather than guessing.

:::figure
id: cost
kind: annotated
track: sales
eyebrow: Step 4 · Your own Test log
title: Cost per positive reply, worked out by hand
alt: Keep your own Test log tab with date, audience, emails sent, spend, replies, positive replies, opt-outs, bounced or stale, and notes. Bounced or stale counts replies like she left the company or we closed, which testers found were most replies on some campaigns. Cost per positive reply is spend divided by positive replies. With none yet, write none yet rather than guessing.
file: Test log tab
code: |
  Date | Audience | Sent | Spend  [1]
  Replies | Positive | Opt-outs  [2]
  Bounced or stale | Notes  [3]
  Cost per positive reply = Spend / Positive  [4]
notes:
  - title: Sent and spend
    text: At about $0.04 an email, a $10 day is roughly 250 sends
  - title: Positive replies
    text: Counted separately from all replies
  - title: Bounced or stale
    text: '"She left the company" and "we closed" count here. It shows data freshness.'
  - title: The one number
    text: No positive replies yet? Write "none yet", never a guess
source: Lesson 8, Step 4. Explee pricing as of November 2026
:::

:::video
id: sales-l8-test
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l8-test.mp4
captions: /learn/video/ai-sales/sales-l8-test.vtt
poster: /learn/video/ai-sales/sales-l8-test.jpg
transcript: With Autopilot off, read the first ten drafts the way you read your Sales Bot's work. Is every detail about the prospect true? Spot-check three against their websites. Is your offer described correctly? Testers saw agents misdescribe offers. Is the sender your real name, with your address and opt-out line? And does it claim any results? Remove them. Approve only what you'd sign yourself. Then run one day at your cap, and keep your own test log, because the dashboard won't show everything. Log the date, the audience, emails sent, spend, replies, positive replies, opt-outs, and bounced or stale contacts, like she left the company, or we closed. Work out cost per positive reply by hand: spend divided by positive replies. If there are none yet, write none yet. Then decide. Keep testing, fix and retest, or stop. And check your card statement after the first week. In the exercise, you'll run the ten dollar test.
:::

## Step 5: Decide what happens next

After the first day, pick one:

:::figure
id: decide
kind: picker
track: sales
eyebrow: Step 5 · Decide what happens next
title: After one day, pick one of three
alt: After one day, keep testing when messages were accurate and stale contacts few, running a week at the same cap. Fix and retest when drafts needed heavy edits or most replies were stale. Stop when you could not turn Autopilot off, set your real name or get an accurate offer, then download your log and close the account.
question: Were the messages accurate, and how many replies were stale?
options:
  - name: Keep testing
    when: Accurate messages, few stale contacts
    text: Same audience for a week at the same cap
  - name: Fix and retest
    when: Heavy edits, or mostly stale replies
    text: Tighten the audience, rewrite the offer description
    pick: true
  - name: Stop
    when: No Autopilot off, no real name, or a wrong offer
    text: Download your log and close the account
action: Whatever you pick, top up in small amounts and check your card statement after week one.
source: Lesson 8, Step 5
:::

- **Keep testing:** messages were accurate and stale contacts were few. Run the same audience for a week at the same cap.
- **Fix and retest:** messages needed heavy edits, or most replies were stale. Tighten the audience and rewrite the offer description.
- **Stop:** you couldn't turn Autopilot off, set your real name, or get an accurate offer. Download your log and close the account.

Whatever you choose, top up in small amounts, and check your card statement after the first week.

:::try-it
Before you open Explee, write the four settings on a sticky note: Autopilot off, budget cap, real sender, one audience. Don't click "launch" until all four are ticked.
:::

:::checkpoint
Q: You open Explee for the first time and it has already drafted a campaign with Autopilot on and a signature reading "Alex, Growth Team." What do you do first?
- [ ] Let it run for a day to see if the emails work
- [ ] Change the signature, then leave Autopilot on to save time
- [x] Turn Autopilot off, set your real name, address and opt-out, then review drafts before anything sends
Why: CAN-SPAM bans misleading sender information, and nothing in this course sends before you've seen it. Fix the sender and turn Autopilot off before the first email goes out.
:::

:::takeaways
- Explee automates the whole cold email loop, from your domain to replies
- Four settings first: Autopilot off, $10 to $30 cap, real sender, one audience
- Prune suggested audiences with your Lesson 1 disqualifiers
- Keep your own Test log; count stale contacts; compute cost per positive reply by hand
- Top up small and check billing after week one
:::

## Go deeper

- [Explee](https://explee.com/) - how the agent works, current pricing and support
- [FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - sender information, postal address and opt-out rules
- [ICO: Electronic mail marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/) - the UK rules if you email prospects there
