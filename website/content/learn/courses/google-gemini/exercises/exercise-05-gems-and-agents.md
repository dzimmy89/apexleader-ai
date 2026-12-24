---
module: 1
lesson_number: 5
course: google-gemini
template: v3
---

# Exercise 5: Hire Your First Skill and Your First Agent

:::key-concept
At the end you have three things. A skill: saved instructions Gemini follows when you call them by name. A weekly job that drafts and never sends. And a one-page "Agent Rules" Doc that says what your AI helpers may and may not do.
:::

**Time:** 30 minutes · **You'll need:** the Gemini app (skills on any plan; Tasks need Google AI Pro or Ultra on a personal account in a supported country), your Business Profile, Customer FAQ and Lead Tracker · **Builds on:** Lesson 5

## Warm-up

:::checkpoint
Q: What's the main difference between a skill and a task?
- [ ] Skills only work in Gmail; tasks only work in Sheets
- [x] A skill is reusable instructions you call in a chat; a task is a goal Gemini works on in the background, often on a schedule
- [ ] They're the same feature with two names
Why: Skills shape how Gemini does a job. Tasks let it do the job while you're away.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start retyping the same prompts with no rules for agents. You finish with an Agent Rules Doc of at least five rules, a client-reply skill tested on three inquiries with a rule added from testing, a scheduled task or written job description that only drafts and never sends, and a reviewed first run where no email was sent or changed.
before:
  label: Where you start
  title: Retyped prompts, no rules
  items:
    - Your Profile, FAQ and Lead Tracker
    - Prompts pasted every time
after:
  label: What you'll have
  title: A skill and an agent
  items:
    - Agent Rules, five or more
    - A client-reply skill, tested 3 times
    - A Monday task that only drafts
    - A first run you've reviewed
source: Exercise 5
:::

1. **Write your rules first.** Make a new Google Doc called `Agent Rules`. Paste this and adjust it:

```text
1. Agents use their own logins or connections, never my main password.
2. Agents get access only to what the job needs.
3. Agents draft; I send. Nothing leaves the business without my click.
4. Agents never move money, pay bills or enter card details.
5. I review every agent's work weekly and turn off what I don't use.
```

2. **Pick your skill.** Choose the request you have reused most in this course. The client reply is a good one.

3. **Create the skill.** In the Gemini app, write it in three parts: Always, Never and Output. Attach your Customer FAQ as a reference file:

```text
Name: client-reply
Purpose: Draft replies to customer inquiries for [business].
Always: answer the question first; offer one next step with a date; plain, warm, short.
Never: quote prices not in the attached FAQ; promise faster than [X] days; give legal or tax advice.
Output: subject line plus reply under 150 words.
```

   No skills on your account yet? Save it as a Gem or a pinned Doc for now.

4. **Test it three times.** Type / and the skill name with three different messages. Add one rule after each mistake.

5. **Set up a task.** If you have Tasks, choose Task next to the typing box and paste:

```text
Every Monday at 7am, check my Gmail from the last 7 days for customer inquiries I haven't replied to.
Add each one to my Lead Tracker sheet with date, name, message and a suggested reply using my client-reply skill.
Do not send, delete, archive or label any email. Do not buy anything or fill in any forms.
```

6. **Check the first run.** Open it from the Scheduled page. Read what it looked at and what it changed.

   You should see drafts only. Nothing sent.

7. **No Tasks?** Write the same instruction into your Agent Rules Doc as a job description for later. Run it once by hand as a normal chat.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: Your 30 minutes, step by step
alt: Write your Agent Rules Doc first. Pick your most reused prompt and create a client-reply skill with Always, Never and Output, attaching your Customer FAQ. Test it three times and add a rule after each mistake. Set up a Monday 7am Task that adds unanswered inquiries to your Lead Tracker and never sends. Then check the first run, or write it as a job description.
steps:
  - title: Agent Rules first
    time: 4 min
    who: you
  - title: Create the skill
    text: Always, Never, Output
    time: 7 min
    who: you
  - title: Test three times
    text: A rule per mistake
    time: 8 min
  - title: Set up the Task
    text: Drafts only
    time: 5 min
    who: you
  - title: Check the first run
    time: 6 min
    who: you
source: Exercise 5, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **The skill does not show when you type /.** Check it saved. Then start a new chat.
- **The task sent an email.** Turn the task off. Add "draft only, never send" as its first line. Add the same rule to Agent Rules.
- **Tasks are not offered in your country.** Use the steps under "No Tasks?" and run the job by hand each Monday.

## Done when

- [ ] An "Agent Rules" Doc with at least five rules
- [ ] A working skill tested on three inquiries, with at least one rule added from testing
- [ ] A scheduled task (or written job description) that only drafts and never sends
- [ ] You've reviewed the first run and confirmed no email was sent or changed

:::figure
id: result
kind: checklist
eyebrow: What step 6 checks
title: Reviewing the first Monday run
alt: When you open the first run from the Scheduled page, confirm it added unanswered inquiries to the Lead Tracker with a suggested reply. Confirm no email was sent, and none was deleted, archived or labeled. Confirm it didn't buy anything or fill in forms. Then read each suggested reply before you use it.
items:
  - status: pass
    title: New rows in the Lead Tracker
    text: Date, name, message, suggested reply
  - status: no
    title: Emails sent
  - status: no
    title: Emails deleted, archived or labeled
  - status: no
    title: Purchases or forms
  - status: check
    title: Read each suggested reply
    text: Before you use it
source: Exercise 5, step 6
:::

A patio builder's first skill might be "quote reply": thank them, ask for photos and the size of the area, and offer two times for a site visit.

:::coached
**For 1-on-1 coaching clients.** Design your Google AI staff for the next 90 days:

1. List five repeat jobs and mark each as: skill, task, or human only.
2. If you're on Workspace, map which jobs would suit a Gemini Enterprise agent with its own account, and which files it would need shared.
3. Write a weekly 15-minute "agent review" checklist you'll actually do.

**Bring to your session:** your Agent Rules, your skill, your task setup or job description, and the five-job map.

**Your coach will:**
- Stress-test your approval rules against real scenarios (refunds, complaints, urgent requests)
- Decide with you whether a personal plan or Workspace plus Gemini Enterprise fits your stage
- Help you write the next two skills
:::
