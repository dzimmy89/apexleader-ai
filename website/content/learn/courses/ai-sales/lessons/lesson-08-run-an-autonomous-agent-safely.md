---
module: 2
lesson_number: 8
course: ai-sales
template: v3
checked: 2026-12
needs: ai-sales/6, ai-sales/7
pairs: ai-sales/9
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
Explee is a cold email tool built to run without you. You give it your website and a budget. It picks who to write to, finds their email, writes, sends, follows up and handles replies. That makes it the fastest way to test a new group of buyers. It is also the easiest way to send something you would never approve. Change four settings before the first send, keep the budget small and keep your own log.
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

- Say what Explee does and how it differs from Origami and your Sales Bot
- Change the four settings that stop it sending unseen, under a made-up name
- Cut its suggested audiences down to one you can judge
- Run a one-day test with a cap, and work out your cost per reply

## Before you start

This lesson is optional. Do it only when you want to test a new group of buyers quickly.

You need:

- Your customer profile from Lesson 1 and your footer from Lesson 2
- A card you are happy to cap at $30
- About 45 minutes

## Why this matters

So far in this course, every draft has waited for you. Tools that send by themselves are the next step the market is pushing. They are useful when you want to find out fast whether a group of buyers responds at all.

They are also where the easiest mistakes happen. Emails go out under a name you did not choose, to people who left their jobs last year, before you have read a word.

The habits in this lesson work for every tool of this kind.

## Meet Explee

Explee is a London company. In May 2026 it opened its sending tool to the public under the name **AutoGTM**. It is now sold simply as Explee, so older reviews and videos use the old name. Here is what it does.

1. You paste your website address. Explee reads your site and suggests groups of buyers, each with a fit score.
2. It finds matching companies and people in its own database and checks their emails.
3. It writes an email for each person.
4. It sends from **Explee's own mailboxes, not your company address**. You set up nothing. Explee says it pauses a mailbox that gets blocked or bounces too much.
5. It follows up on a timer. It sends your booking link when a lead asks for a call. Replies land in an inbox tab. A dashboard shows each audience as Scaling, Working or Paused, and the tool moves budget toward the ones with the lowest cost per lead.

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

**What it costs.** As of December 2026, finding leads is free. You pay about 4 cents for each email sent, with a daily budget you set and no monthly plan. New accounts get $30 of free sending, which Explee says covers about the first 750 emails. After that your card is charged, usually $5 or more at a time. Check [Explee](https://explee.com/) for the current price.

**What testers found.** Reviewers call Explee the most hands-off tool of its kind. One said they would have answered some of its emails themselves. They also reported:

- An **Autopilot** switch that was **on by default**, so writing and sending start without you
- Emails **signed with a name the tool made up**
- Replies passing through a separate address that Explee controls
- Many replies from **stale contacts**, such as people who had left or businesses that had closed, and no bounce numbers in the dashboard
- Weak results outside English-speaking countries
- Billing complaints on Trustpilot about cancelling and surprise charges. Explee refunded some of them.

None of that means "do not use it". It means set it up with care.

## Step 1: Change four settings before the first send

Do this in your first sitting, before one email goes out. Take a screenshot of each.

| # | Setting | Change it to | Why |
|---|---|---|---|
| 1 | Autopilot | **Off** | So you review drafts before anything sends |
| 2 | Daily budget | **$10 to $30** | Caps the damage if the audience or message is wrong |
| 3 | Sender name and signature | **Your real name, business and postal address** | CAN-SPAM bans misleading header and "from" information, and requires a postal address and opt-out in every email |
| 4 | Audiences switched on | **One** | You can only judge results you can attribute |

You should have four screenshots.

If you cannot turn Autopilot off or set your real name, stop. Contact Explee support before you add any money.

:::warning
Explee's mailboxes send for you, but the emails promote your business. You are responsible for them under the US email law. Check that every draft has a working opt-out line and your postal address. If not, add them to the template before you send.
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

## Step 2: Cut the audiences down to one

Explee suggests groups from your website. For Rolling Ledger it might suggest "independent food trucks", "taco truck owners", "restaurant groups" and "event caterers". A fit score is the tool's guess, not proof.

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

1. Delete anything your Lesson 1 profile rules out, such as restaurant groups and franchises.
2. Keep the one group closest to your best Lesson 6 leads.
3. Read 10 sample people from it. If more than two are wrong, edit the group's description and look again.
4. Stay in your own country for the first test. Other countries often have stricter rules for cold email.

You should see one audience switched on.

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

With Autopilot off, read the first 10 drafts.

1. Is every detail about the person true? Check three against their website.
2. Is your offer described correctly? Testers saw tools get offers wrong.
3. Is the sender your real name, with your address and opt-out line?
4. Does it claim any results? Remove the claim.

Edit what needs it. Approve only what you would sign yourself.

## Step 4: Run one day and log it yourself

1. Set the budget and switch on one campaign.
2. Let it send one day's budget.
3. In your Lead list sheet, add a tab called **Test log** with this header row:

```text
Date | Audience | Emails sent | Spend | Replies | Positive replies | Opt-outs | Bounced or stale | Notes
```

4. Fill in one row for the day.

"Bounced or stale" counts replies such as "she left the company" or "we closed". Testers found these were most of the replies on some runs. The number tells you how fresh the data is.

5. Work out **cost per positive reply**: spend divided by positive replies. If there are none yet, write "none yet". Do not guess.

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

After the first day, pick one.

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

- **Keep testing.** The emails were accurate and few contacts were stale. Run the same audience for a week at the same cap.
- **Fix and test again.** The emails needed heavy edits, or most replies were stale. Tighten the audience and rewrite how your offer is described.
- **Stop.** You could not turn Autopilot off, set your real name or get your offer described correctly. Download your log and close the account.

Whatever you choose, add money in small amounts. Check your card statement after the first week.

:::try-it
Before you open Explee, write the four settings on a sticky note: Autopilot off, budget cap, real sender, one audience. Do not click "launch" until all four are ticked.
:::

## If it goes wrong

- **Emails went out before you reviewed them.** Autopilot was on. Turn it off and read everything that was sent.
- **The signature shows a name that is not yours.** Pause the campaign. Fix the sender name before one more email goes out.
- **Most replies say the person has left.** The data is stale. Stop this audience and try a different one.
- **A charge you did not expect.** Take a screenshot of your budget setting and write to Explee support.

:::checkpoint
Q: You open Explee for the first time and it has already drafted a campaign with Autopilot on and a signature reading "Alex, Growth Team." What do you do first?
- [ ] Let it run for a day to see if the emails work
- [ ] Change the signature, then leave Autopilot on to save time
- [x] Turn Autopilot off, set your real name, address and opt-out, then review drafts before anything sends
Why: CAN-SPAM bans misleading sender information, and nothing in this course sends before you've seen it. Fix the sender and turn Autopilot off before the first email goes out.
:::

:::takeaways
- Explee runs the whole cold email job, from your website to replies.
- Four settings first: Autopilot off, a $10 to $30 cap, your real name, one audience.
- Cut suggested audiences using your Lesson 1 profile.
- Keep your own Test log. Count stale contacts. Work out cost per positive reply by hand.
- Add money in small amounts and check your card after week one.
:::

## Go deeper

- [Explee](https://explee.com/) - how it works, current pricing and support
- [FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - sender information, postal address and opt-out rules
- [ICO: Electronic mail marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/) - the UK rules if you email people there
