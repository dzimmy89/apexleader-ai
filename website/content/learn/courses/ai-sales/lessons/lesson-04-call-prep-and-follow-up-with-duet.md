---
module: 1
lesson_number: 4
course: ai-sales
template: v3
checked: 2026-12
needs: always-on-agents/1, ai-sales/3
pairs: always-on-agents/2
---

# Lesson 4: Call Prep and Follow-Up With Duet

:::video
id: sales-l4-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l4-overview.mp4
captions: /learn/video/ai-sales/sales-l4-overview.vtt
poster: /learn/video/ai-sales/sales-l4-overview.jpg
transcript: Founders lose deals in two places around a call: walking in unprepared, and following up three days late. Neither takes skill. Both take a system. This is AI Sales, lesson four: call prep and follow-up with Duet. In this lesson: connect only what calls need, read the brief, capture the call, approve the follow-up, and learn from your calls. Claude Duet is Anthropic's proactive agent, in research preview. It checks your connected apps, sends a morning brief, and flags what needs attention. Connect four things: your calendar, your email, your CRM and your notes folder. Before each call, Duet writes a one-page brief. After the call, you send it your notes, and within the hour it drafts a follow-up email and a CRM update. You approve both. Every outgoing message waits for your click. First, the connections.
:::

:::key-concept
Claude Duet is an AI helper from Anthropic that reaches out to you first. It checks the apps you have connected, sends you a morning brief and messages you when something needs you. Use it as your sales assistant around every call. It prepares a one-page brief before. It drafts the follow-up and the CRM notes after. It asks for your approval before anything is sent.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 4 of 9
title: From unprepared and three days late to briefed and followed up in an hour
alt: Founders lose deals around calls, walking in unprepared and following up three days late. The lesson connects only what calls need to Claude Duet, gets a one-page brief before every call, turns your notes into a follow-up and CRM update within the hour, and asks Duet to keep watch. You finish with every call briefed and followed up, and every send waiting for your click.
start:
  title: Unprepared, then late
  text: No brief before the call, follow-up three days after.
steps:
  - title: Connect four apps
    text: Calendar, email, CRM, notes
  - title: A brief before every call
    text: One page, an hour ahead
  - title: Follow-up within the hour
    text: Email and CRM update, you approve
end:
  big: 1 hour
  text: From hanging up to a follow-up you approved, with reminders if the next step slips.
source: AI Sales, Lesson 4
:::

## What you'll be able to do

- Set up Duet with the apps a sales call depends on
- Get the same one-page brief before every sales call
- Turn your call notes into a follow-up email and a CRM update within the hour
- Keep approvals, recording consent and privacy in order

## Before you start

You need:

- A Claude Pro plan or higher, with Gmail, Google Calendar and Google Drive connected
- Your Pipeline tab from Lesson 3
- Claude Duet. It comes with paid Claude plans in most countries, with no waitlist. No Duet in your country yet? Every request in this lesson works in a normal Claude chat. You just start it yourself.
- About 30 minutes

## Why this matters

Calls are where deals move. Owners lose deals in the two places around them: walking in unprepared, and following up three days late.

Neither takes skill. Both take time you do not have on a busy day. Duet is built to speak first, which is just what a sales assistant should do: "Your 2pm is with Smoke and Salt Tacos. Here is your brief."

## Meet Claude Duet

This is what Anthropic had confirmed as of December 2026.

- Duet is its own product, on claude.ai and as an app for iPhone, Android and Mac.
- It comes with Pro, Max, Ultra and Team plans in 153 countries, with no waitlist. The UK, Switzerland and the EEA are not supported yet.
- It sends a short morning brief and checks your connected apps every few hours.
- It uses what your Claude account already has connected.
- It runs online, so your computer can be off.
- It asks before it sends a message, makes a payment, signs a document or deletes a file.
- Its checks count toward your plan's allowance.

Details will change, so check Anthropic's Duet page.

:::figure
id: duet
kind: stats
track: sales
eyebrow: Meet Claude Duet
title: What is confirmed, December 2026
alt: Claude Duet launched on October 21, 2026, and is now open without a waitlist to Claude Pro, Max, Ultra and Team subscribers in 153 countries, including the United States. It sends a morning brief and checks your connected apps every few hours, running in the cloud so your computer can be off. It asks before sending, paying, signing or deleting, and background checks count toward your plan's usage.
items:
  - value: Oct 21, 2026
    label: Launched
    note: Web, iPhone, Android and Mac
  - value: Paid plans
    label: No waitlist
    note: Not in your country yet? Same prompts in Claude or Cowork.
  - value: Every few hours
    label: Checks your apps
    note: In the cloud, so your computer can be off
  - value: Asks first
    label: Before sends, payments, signatures, deletes
    key: true
takeaway: Background checks count toward your Claude plan's usage limits.
source: Anthropic help center
asof: December 2026
:::

## Step 1: Connect only what calls need

A sales assistant needs four things: your calendar, your email, your CRM and your notes folder. Connect those and nothing more. Skip your bank, your books and your personal accounts.

Then teach it the routine. Paste this into Duet, or into a Claude chat:

```text
You're my sales assistant. Remember this routine.

Before calls: Each morning, look at today's calendar. For any meeting with someone in my CRM Pipeline (or any external attendee from a business), prepare a one-page brief and send it to me at least one hour before the call.

Brief format:
1. Who: name, role, business, how we met, CRM stage.
2. History: every email and meeting with them, newest first, one line each.
3. Their business: three facts from their own website, with links.
4. Likely needs: two guesses based on the above, labeled as guesses.
5. My goal for this call: the next step that would move the deal forward.
6. Three questions to ask.

After calls: When I send you notes from a call, draft (a) a follow-up email and (b) CRM updates. Don't send or update anything until I approve.
```

You should see it confirm the routine. Ask it for a brief on your next meeting to test it.

You should see a brief with six parts.

:::figure
id: brief
kind: cards
track: sales
eyebrow: Step 1 · The brief format
title: A one-page brief in six parts
alt: A call brief has six parts. Who covers name, role, business, how you met and CRM stage. History lists every email and meeting, newest first. Their business gives three facts from their own site, with links. Likely needs gives two guesses, labeled as guesses. My goal is one next step that moves the deal. Then three questions to ask.
items:
  - title: 1. Who
    text: Name, role, business, how you met, CRM stage
    icon: user
  - title: 2. History
    text: Every email and meeting, newest first, one line each
    icon: history
  - title: 3. Their business
    text: Three facts from their own site, with links
    icon: globe
  - title: 4. Likely needs
    text: Two guesses, labeled as guesses
    icon: lightbulb
  - title: 5. My goal
    text: The one next step that moves the deal
    icon: target
    key: true
  - title: 6. Three questions
    text: To ask on the call
    icon: message-circle
action: Connect only calendar, email, CRM and notes. Skip your bank, accounting app and personal accounts.
source: Lesson 4, Step 1
:::

## Step 2: Read the brief like a pilot's checklist

A good brief takes three minutes to read. Check three things before the call.

:::figure
id: preflight
kind: checklist
track: sales
eyebrow: Step 2 · Three-minute preflight
title: Read the brief like a pilot's checklist
alt: Before the call, check three things. Is the history complete? If a meeting you remember is missing, the gap is in your connected data, so note it in the CRM. Are the facts sourced? Click one link, because agents mix up businesses with similar names. Is the goal one specific next step, like booking a 30-minute walkthrough next week, rather than build rapport?
items:
  - title: History complete?
    text: A missing meeting means a gap in your connected data. Note it in the CRM.
    status: check
  - title: Facts sourced?
    text: Click one link. Agents mix up businesses with similar names.
    status: check
  - title: '"Book a 30-minute walkthrough of their books next week"'
    text: One specific next step
    status: pass
  - title: '"Build rapport"'
    text: Not a goal
    status: fail
action: 'Too long? Tell Duet: "Cut briefs to half a page. Drop section 4 unless the CRM has notes."'
source: Lesson 4, Step 2
:::

- **Is the history complete?** If you know you met at an event and it is missing, add a note to the CRM.
- **Are the facts sourced?** Click one link. AI can mix up businesses with similar names.
- **Is the goal one specific next step?** "Book a 30-minute look at their books for next week" beats "build rapport".

Too long? Say: "Cut briefs to half a page."

:::video
id: sales-l4-brief
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l4-brief.mp4
captions: /learn/video/ai-sales/sales-l4-brief.vtt
poster: /learn/video/ai-sales/sales-l4-brief.jpg
transcript: A good brief takes three minutes to read, in six parts. Who: name, role, business, how you met, and their CRM stage. History: every email and meeting, newest first, one line each. Their business: three facts from their own website, with links. Likely needs: two guesses, labeled as guesses. Your goal for this call: one next step that moves the deal forward. And three questions to ask. Then read it like a pilot's checklist. Is the history complete? If a conversation is missing, the gap is in your connected data. Are the facts sourced? Click one link, because agents can mix up businesses with similar names. And is the goal one specific next step? Book a thirty-minute walkthrough next week beats build rapport. If briefs run long, tell Duet to cut them to half a page. It remembers your preferences. Next: the call itself.
:::

## Step 3: Capture the call

Take notes any way you like: a few bullets, a voice memo you turn into text or a transcript from your meeting tool.

:::warning
Recording laws differ by state and by country. Some US states require everyone on the call to agree. The simple rule: always ask "Mind if I record this so I can focus on you and not on taking notes?" Record only if they say yes. Leave out sensitive personal details that the follow-up does not need.
:::

Within an hour of the call, send your notes:

```text
Notes from my call with Dana at Smoke and Salt Tacos:
- 2 trucks, 6 staff, Dana does books on Sunday nights
- Uses a spreadsheet, accountant complained last April
- Wants monthly P&L, worried about cost
- Next step: I send pricing for monthly package + sample report by Thursday
- She'll loop in her business partner Sam

Draft the follow-up email and the CRM updates.
```

You should see two things come back: a draft email and a list of proposed CRM changes.

## Step 4: Approve the follow-up and the update

:::figure
id: approve
kind: compare
track: sales
eyebrow: Step 4 · Two drafts to approve
title: What to check in the email and the CRM update
alt: Duet returns two drafts. Check the follow-up email restates what they said in their words, confirms the next step and date, promises only what you agreed and has no brochure lines. Check the CRM update proposes the right stage, a dated note, the next step and its date. In the example, send pricing and a sample report by Thursday.
before:
  label: The follow-up email
  title: Restate, confirm, promise nothing new
  items:
    - What they said, in their words
    - The next step and its date
    - Only what you agreed. Cut brochure lines.
after:
  label: The CRM update
  title: Stage, note, next step, date
  items:
    - Stage to Call booked or Proposal sent
    - A dated note
    - '"Send pricing and sample report", by Thursday'
    - Your CRM Keeper picks it up on its next run
source: Lesson 4, Step 4
:::

**The email.** Check that it repeats what they said in their words, confirms the next step and the date, and promises only what you agreed. Cut any line that sounds like a brochure. Then approve the send, or copy it into your own email.

**The CRM update.** It should propose a new stage, a dated note, the next step and a date for it. Approve it.

Then ask it to keep watch:

```text
If I haven't sent Dana the pricing by Thursday noon, remind me. If she hasn't replied 3 business days after I send it, draft a short check-in for me to approve.
```

That is the follow-up habit most owners never build. Every message going out still waits for your click.

:::figure
id: cycle
kind: timeline
track: sales
eyebrow: The call cycle
title: From morning brief to a check-in that waits for you
alt: The call cycle. Duet sends the brief at least an hour before. You hold the call, asking before you record. Within an hour you send notes and approve the follow-up and CRM drafts. If pricing has not gone by Thursday noon, Duet reminds you. After three quiet business days it drafts a check-in for you to approve.
items:
  - when: Morning
    title: Brief arrives
    text: At least an hour before the call
  - when: The call
    title: Ask before recording
    text: Only record if they say yes
    you: true
  - when: Within 1 hour
    title: Notes to Duet
    text: Bullets, a memo or a transcript
    you: true
  - when: Same hour
    title: Approve both drafts
    text: Follow-up email and CRM update
    you: true
  - when: Thursday noon
    title: Reminder if pricing has not gone
  - when: 3 quiet business days
    title: Check-in drafted
    text: Waits for your click
source: Lesson 4, Steps 3 and 4
:::

:::video
id: sales-l4-follow-up
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l4-follow-up.mp4
captions: /learn/video/ai-sales/sales-l4-follow-up.vtt
poster: /learn/video/ai-sales/sales-l4-follow-up.jpg
transcript: Within an hour of the call, paste your notes into the Duet thread. A few bullets is enough: their situation, what worries them, and the next step you agreed. Duet returns two drafts. First, the email. Check that it restates what they said in their own words, confirms the next step and the date, and promises only what you agreed. Cut any line that sounds like a brochure. Second, the CRM update: the new stage, a dated note, the next step, and its date. Approve both. Then ask Duet to keep watch. If you haven't sent the pricing by Thursday noon, remind me. If they haven't replied three business days after I send it, draft a short check-in for me to approve. That's the follow-up habit most founders never build. One rule before any of this: always ask before you record a call. Some states require everyone's consent. In the exercise, you'll run a full call cycle.
:::

## Step 5: Learn from your calls

After five or ten calls, ask:

```text
Look at my last 10 call notes and follow-ups in this thread.
What questions do prospects ask most? What objections come up? Which calls led to a proposal and what did they have in common?
Give me 5 bullet points and one change to my call routine.
```

You should see five points and one suggested change.

:::try-it
Open your calendar and find your next meeting with someone outside your business. Write the one sentence for "My goal for this call". If you cannot write it, fix that first, with or without AI.
:::

## If it goes wrong

- **No brief arrived.** The person may not be in your Pipeline tab. Add them, or ask for the brief by hand.
- **The brief is about the wrong business.** Give the site address and ask again.
- **The history is empty.** Check that Gmail is connected to your Claude account.
- **The draft promises something you never offered.** Remove it. Tell the helper: "Only repeat what was agreed in my notes."

:::checkpoint
Q: After a call, Duet drafts a follow-up promising "a free month to get started." You never offered that. What should you do?
- [ ] Approve it, since a free month might help close the deal
- [x] Edit the draft to remove the promise, then approve, and tell Duet to only restate what was agreed
- [ ] Let it send and correct it in your next email
Why: Follow-ups should only confirm what you actually agreed. Fix the draft before approval and correct the preference so it doesn't repeat.
:::

:::takeaways
- Duet reaches out first: a morning brief, checks through the day and one ongoing thread.
- Connect only your calendar, email, CRM and notes.
- Get a one-page brief before every call. Send a follow-up and a CRM update within the hour after.
- You approve every email. Record a call only with consent.
:::

## Go deeper

- [Anthropic launches Claude Duet (MacRumors)](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) - what it does and how it asks for approval
- [Claude Cowork overview](https://claude.com/cowork) - another way to get timed prep if you do not have Duet
- [HubSpot connector for Claude](https://ecosystem.hubspot.com/marketplace/listing/hubspot-connector-for-claude) - link a full CRM to your Claude account
