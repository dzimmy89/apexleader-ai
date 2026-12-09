---
module: 1
lesson_number: 4
course: ai-sales
template: v2
checked: 2026-12
needs: always-on-agents/1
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
Claude Duet is Anthropic's proactive agent: it checks your connected apps, sends you a morning brief, and messages you when something needs attention. Use it as your sales assistant around every call. It prepares a one-page brief before, drafts the follow-up and CRM notes after, and asks for your approval before anything is sent.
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

- Set up Claude Duet with the apps a sales call depends on
- Get a consistent one-page brief before every sales call
- Turn your call notes into a follow-up email and CRM update within the hour
- Keep approvals, recording consent and privacy in order

## Why this matters

Calls are where deals move, and founders lose deals in the two places around them: walking in unprepared, and following up three days late. Neither takes skill. Both take time you don't have on a busy day. Duet is built to reach out before you ask, which is exactly what a sales assistant should do: "Your 2pm is with Smoke and Salt Tacos. Here's your brief."

## Meet Claude Duet

Anthropic launched Claude Duet on October 21, 2026, as a research preview. Here's what's confirmed as of December 2026:

- It's a standalone agent product, available on claude.ai and as a Duet app for iPhone and Android.
- Access is by waitlist or an invite from a current user, for Claude Pro, Max and Ultra subscribers in the US, India, Indonesia, Brazil and Japan. Everyone in the US who joined the waitlist by November 12 has been invited.
- It sends a short morning brief of important items from your connected apps, and checks those apps every few hours to flag what needs attention.
- It uses the memory, skills and connected apps from your Claude account, so if you've connected Gmail, Google Calendar or HubSpot to Claude, Duet can use them.
- It runs in the cloud on a virtual machine with its own browser, so your computer doesn't need to be on.
- Everything happens in one ongoing thread rather than separate chats.
- It asks for your approval before acting on things like sending a message, making a payment, signing a document, or deleting a file. It doesn't see your passwords when given account access.
- Background checks count toward your Claude plan's usage limits.

Because it's a research preview, features and availability will change quickly. Check Anthropic's current Duet page before you rely on any specific behavior. If you aren't off the waitlist yet, every prompt in this lesson also works in regular Claude with the same connectors, or in Claude Cowork as a scheduled task. You just trigger it yourself.

:::figure
id: duet
kind: stats
track: sales
eyebrow: Meet Claude Duet
title: What is confirmed at launch
alt: Claude Duet launched on October 21, 2026, as a research preview. Access is by waitlist or invite for Claude Pro, Max and Ultra subscribers in five countries, including the United States. It sends a morning brief and checks your connected apps every few hours, running in the cloud so your computer can be off. It asks before sending, paying, signing or deleting, and background checks count toward your plan's usage.
items:
  - value: Oct 21, 2026
    label: Research preview
    note: Web and an iOS app
  - value: US Pro, Max
    label: Waitlist access
    note: Not off it yet? Same prompts in Claude or Cowork.
  - value: Every few hours
    label: Checks your apps
    note: In the cloud, so your computer can be off
  - value: Asks first
    label: Before sends, payments, signatures, deletes
    key: true
takeaway: Background checks count toward your Claude plan's usage limits.
source: MacRumors, Oct 21, 2026
asof: October 2026
:::

## Step 1: Connect only what calls need

A sales assistant needs four things: your calendar (who and when), your email (the history), your CRM (stage and notes), and your notes folder. Connect those to your Claude account and nothing more. Skip your bank, your accounting app and personal accounts. If your CRM is the Google Sheet from Lesson 3, connect Google Drive. If it's HubSpot, connect the HubSpot connector.

Then teach Duet the routine in its thread:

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

A good brief takes three minutes to read. Before the call, check:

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

- **Is the history complete?** If you know you talked at a conference and it's missing, the gap is in your connected data. Note it in the CRM.
- **Are the facts sourced?** Click one link. Agents can mix up businesses with similar names.
- **Is the goal one specific next step?** "Book a 30-minute walkthrough of their books for next week" beats "build rapport."

If the briefs are too long, tell Duet: "Cut briefs to half a page. Drop section 4 unless the CRM has notes." It remembers your preferences.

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

Take notes in whatever form you like: a few bullets in a doc, a voice memo you transcribe, or a transcript from your meeting tool.

:::warning
Recording laws differ by state and country. Some US states require everyone on the call to consent. The simple rule: always ask "Mind if I record this so I can focus on you instead of taking notes?" and only record if they say yes. Don't paste call content into a tool your client would object to, and leave out sensitive personal details that aren't needed for the follow-up.
:::

Within an hour of the call, send your notes to Duet:

```text
Notes from my call with Dana at Smoke and Salt Tacos:
- 2 trucks, 6 staff, Dana does books on Sunday nights
- Uses a spreadsheet, accountant complained last April
- Wants monthly P&L, worried about cost
- Next step: I send pricing for monthly package + sample report by Thursday
- She'll loop in her business partner Sam

Draft the follow-up email and the CRM updates.
```

## Step 4: Approve the follow-up and the update

Duet should return two things. Review both:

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

**The email.** Check that it restates what they said in their words, confirms the next step and date, and promises only what you agreed. Cut any line that sounds like a brochure. Then approve the send, or copy it into your own email.

**The CRM update.** It should propose: Stage moves to "Call booked" or "Proposal sent" as appropriate, a dated note, the next step ("Send pricing and sample report"), and a next step date (Thursday). Approve it, and your CRM Keeper from Lesson 3 will see the change on its next run.

Ask Duet to keep watch:

```text
If I haven't sent Dana the pricing by Thursday noon, remind me. If she hasn't replied 3 business days after I send it, draft a short check-in for me to approve.
```

That's the follow-up habit most founders never build, now running on its own. Every outgoing message still waits for your click.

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

After five or ten calls, ask for a pattern review:

```text
Look at my last 10 call notes and follow-ups in this thread.
What questions do prospects ask most? What objections come up? Which calls led to a proposal and what did they have in common?
Give me 5 bullet points and one change to my call routine.
```

Use what you learn to update the brief format and your proposal template in Lesson 5.

:::try-it
Open your calendar and find your next external meeting. Write the one sentence for "My goal for this call." If you can't write it, that's the first thing to fix, with or without an agent.
:::

:::checkpoint
Q: After a call, Duet drafts a follow-up promising "a free month to get started." You never offered that. What should you do?
- [ ] Approve it, since a free month might help close the deal
- [x] Edit the draft to remove the promise, then approve, and tell Duet to only restate what was agreed
- [ ] Let it send and correct it in your next email
Why: Follow-ups should only confirm what you actually agreed. Fix the draft before approval and correct the preference so it doesn't repeat.
:::

:::takeaways
- Claude Duet (research preview, Pro, Max and Ultra, waitlist or invite) is proactive: morning brief, periodic checks, one ongoing thread
- Connect only calendar, email, CRM and notes; it uses your Claude account's connectors and memory
- A one-page brief before every call, and a follow-up plus CRM update within the hour after
- Duet asks before sending messages; you approve every email and record calls only with consent
:::

## Go deeper

- [Anthropic launches Claude Duet (MacRumors)](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/) - availability, features and approval behavior at launch
- [Claude Cowork overview](https://claude.com/cowork) - an alternative for scheduled prep while you wait for Duet access
- [HubSpot connector for Claude](https://ecosystem.hubspot.com/marketplace/listing/hubspot-connector-for-claude) - connect your CRM to your Claude account
