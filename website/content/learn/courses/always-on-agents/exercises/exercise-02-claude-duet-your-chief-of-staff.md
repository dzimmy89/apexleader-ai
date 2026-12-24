---
module: 1
lesson_number: 2
course: always-on-agents
template: v3
---

# Exercise 2: Set Up Your Chief of Staff Brief

:::key-concept
At the end Claude Duet has what it needs to act as your chief of staff: two connected apps, a morning brief format, rules for when it may interrupt you and three first tasks. Not on Duet yet? You run the same brief in Claude chat each morning.
:::

**Time:** 30 minutes · **You'll need:** a Claude Pro, Max or Ultra account for Duet (any Claude plan for the fallback), Gmail and Google Calendar, your Job Spec from Exercise 1 · **Builds on:** Lesson 2

## Warm-up

:::checkpoint
Q: Duet asks to approve sending a reminder email to a client. You are in a meeting. What happens if you do not respond right away?
- [ ] It sends the email after five minutes
- [x] It finishes the rest of the task and brings the approval back to you later
- [ ] It deletes the draft
Why: Anthropic's help center says Duet completes the rest of the task and returns the approval later. Nothing is sent without you.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with your Job Spec and a Claude account. You finish on the Duet waitlist or the fallback path, with only email and calendar connected and no payment tools, a morning brief spec, interrupt rules, three first tasks that each end with a gate, a safety note, and one brief already run with an improvement noted.
before:
  label: Where you start
  title: A job spec, no chief of staff
  items:
    - Your Job Spec from Exercise 1
    - A Claude account
after:
  label: What you'll have
  title: A chief of staff, briefed
  items:
    - Email and calendar only
    - A brief spec and interrupt rules
    - Three tasks, each with a gate
    - One brief run, one fix noted
source: Exercise 2
:::

1. **Check if you can use Duet.** Duet is a research preview for Claude Pro, Max and Ultra accounts in the US, India, Indonesia, Brazil and Japan. You get in by waitlist or by an invite from a current user. If that fits you, go to the Claude Duet product page and select **Join the waitlist**, or accept a friend's invite. Use the same email as your Claude account. Describe the first job you would hand off. If it does not fit you, use step 7.

2. **Connect two apps.** In your Claude settings, connect Gmail and Google Calendar only. Duet uses what you connect in Claude. Do not connect payment tools. Do not add Link or Shop Pay inside Duet.

3. **Write your morning brief:**

```text
MORNING BRIEF, in this order:
1. Client emails waiting more than 24 hours (name, subject, one-line ask)
2. Today's meetings with a one-line prep note each
3. Anything due in the next 3 days
4. Invoices or payments mentioned in email (list only; I handle money)
5. One thing I might be missing
Keep it under 150 words.
```

4. **Write your interrupt rules.** These are the only reasons to message you during the day:

```text
Only interrupt me if: a client writes "urgent", "cancel" or "refund";
a meeting in the next 2 hours changes; or something you're working on
needs my approval. Everything else waits for tomorrow's brief.
```

5. **Write three first tasks.** Take them from your Job Spec. End each with where it stops. For example: "Draft reminders for invoices over 14 days late. Do not send; show me for approval."

6. **Write your safety note.** You paste it as Duet's first message. Say what it may do alone and what needs your approval: sends, booking with outsiders and deleting. Say it must never handle payments.

7. **Fallback.** Not admitted yet, or outside the five countries? In Claude chat with Gmail and Calendar connected, paste your brief each morning. Keep the same rules. You can move it to Duet later with no changes.

8. **Run it once.** Use Duet or the fallback.

   You should see a brief in the order you wrote. Note one thing to change.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 30 minutes, step by step
alt: Check eligibility and join the waitlist with your Claude email, or choose the fallback path. Connect only Gmail and Calendar. Write the morning brief spec and interrupt rules. Write three first tasks that each end with a gate, plus a safety note. Then run the brief once, in Duet or as a Claude chat prompt, and note one change.
steps:
  - title: Waitlist or fallback
    time: 4 min
    who: you
  - title: Email and calendar only
    time: 3 min
    who: you
  - title: Brief spec, interrupt rules
    time: 8 min
    who: you
  - title: Three tasks, safety note
    text: Every task ends with a gate
    time: 8 min
    who: you
  - title: Run it once
    time: 7 min
source: Exercise 2, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The brief lists every email.** Add: "Only clients, only waiting more than 24 hours, ten lines at most."
- **Duet asks to send while you are busy.** Let it wait. Approve when you can read it. Nothing is lost.
- **Claude cannot see your calendar.** Open Settings, then Connectors, and sign in to Google Calendar again.

## Done when

- [ ] You joined the waitlist with your Claude email, or chose the fallback path
- [ ] Only email and calendar are connected, and no payment tools
- [ ] Your brief spec, interrupt rules, three tasks and safety note are saved together
- [ ] Every task ends with a gate that blocks sending without approval
- [ ] You ran the brief once and wrote down one improvement

:::figure
id: result
kind: compare
eyebrow: Two paths, same setup
title: Duet, or the fallback until you're admitted
alt: Two paths. On the Duet path, for Claude Pro, Max and Ultra accounts in a Duet country, Duet builds the brief on its own each morning and interrupts only by your rules. On the fallback path, outside those countries or not yet admitted, you paste the brief spec into Claude chat with Gmail and Calendar each morning. Both keep the same rules and gates and move over unchanged.
before:
  label: Fallback path
  title: Claude chat, each morning
  items:
    - Paste the brief spec yourself
    - Same interrupt rules and gates
after:
  label: Duet path
  title: Pro, Max or Ultra, admitted
  items:
    - The brief arrives on its own
    - Interrupts only by your rules
    - Moves over unchanged
source: Exercise 2, steps 1 and 7
:::

A patio builder's interrupt rules might be short: a customer writes "leak", "damage" or "cancel", or tomorrow's forecast changes to rain.

:::coached
**For 1-on-1 coaching clients.** Make the chief of staff earn its keep.

1. Run the brief daily for five days and log each item it flagged, missed or over-flagged.
2. Add one more connector your business depends on (for example QuickBooks or HubSpot) at the lowest access level, and one task that uses it.
3. Draft a short weekly report request: what it handled, what waited for you, what it was unsure about.

**Bring to your session:** the five-day log, your updated brief spec and the weekly report.

**Your coach will:**
- Tune the brief order and interrupt rules from your log
- Review the new connector's access and the task's gate
- Decide whether it is ready for a second job
:::
