---
module: 1
lesson_number: 3
course: always-on-agents
template: v2
---

# Exercise 3: Write Your Dot's Rulebook and First Space Page

:::key-concept
You'll write a complete Custom rules set for a dot, decide which plugins it gets, and build a "Weekly Pipeline" page in ChatGPT Space that refreshes on a schedule. If you don't have a dot yet, you'll still finish with a ready-to-paste rulebook and a page plan.
:::

**Time:** 30 minutes · **You'll need:** ChatGPT Plus, Pro or Business with a dot (full path) or any ChatGPT plan (planning path), your Job Spec from Exercise 1 · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with your Job Spec and ChatGPT. You finish with a dot rulebook where sends, shares and deletes are Ask before and money, logins and signatures are Hand off to me, only the plugins the job needs connected, a Weekly Pipeline Space page with a verified Monday schedule, and knowing what Pause does not stop.
before:
  label: Where you start
  title: ChatGPT, no rules
  items:
    - Your Job Spec from Exercise 1
    - Default dot settings
after:
  label: What you'll have
  title: A dot with a rulebook
  items:
    - Four behaviors, every rule
    - Only the plugins you need
    - A Weekly Pipeline page, scheduled
    - Your off switches, found
source: Exercise 3
:::

## Warm-up

:::checkpoint
Q: You want your dot to draft invoices but never send them without you. Which rule behavior fits sending invoices?
- [ ] Take action without asking
- [ ] Take action when you say so, then ask it to draft
- [x] Ask before taking action
Why: Invoices leave the business and involve money, so every send needs your approval. Asking for drafts does not authorize sending.
:::

## Steps

1. **Check eligibility.** Dots are rolling out to ChatGPT Plus (from December 2, 2026) and are included with Pro, Business Premium, Business Standard and Enterprise, for adults 18+ in supported regions. If you're on Plus and don't see it yet, use the planning path for now. If you are eligible, create your dot in the ChatGPT app or desktop web and name it after its role.

2. **Pick plugins.** From your Job Spec, list the apps the dot needs. Connect only those (on mobile: profile, **Customize > Plugins**). Review each plugin's permissions before connecting. No banking, payroll or payment plugins.

3. **Write your rulebook.** Fill in one line per rule, using the four behaviors:

```text
TAKE ACTION WITHOUT ASKING:
- Save research and summaries to my Space pages
TAKE ACTION WHEN I SAY SO:
- Create calendar holds for my own internal work
ASK BEFORE TAKING ACTION:
- Sending any email, Slack or Teams message outside my business
- Creating, editing or sending invoices or quotes
- Sharing any page or file with anyone
- Deleting anything
HAND OFF TO ME:
- Payments, refunds, bank or payroll
- Signing in, accepting terms, signing documents
```

4. **Enter the rules** (desktop and web: **Settings > Personalization > Custom rules**; mobile: **Customize > Custom rules**). Select **Add**, describe the action, choose the behavior, save. Read the default rules already listed.

5. **Build the Space page.** In ChatGPT Space, create a page and mention your dot:

```text
@[your dot] Create a page called "Weekly Pipeline". From my connected email
and calendar, list this week's new leads and booked calls in a table:
name, source, last contact, next step. Do not contact anyone.
```

6. **Schedule the refresh.** In chat, ask: "Set up a scheduled task to refresh my Weekly Pipeline page every Monday at 8 a.m." Then open **Scheduled** in the dot's profile, check the timing and destination, and confirm after the first real run.

7. **Find your off switches.** Locate **Pause** in the profile's ••• menu, the **Activity** list, and **Scheduled**. Write one line each on what they stop.

8. **Planning path.** No dot yet? Save the rulebook and the page prompt. In a regular ChatGPT project, paste the rulebook into the project instructions and run the page prompt manually.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 30 minutes, step by step
alt: Check eligibility and create your dot. Connect only the plugins your Job Spec needs. Write a rulebook using the four behaviors and enter it under Custom rules. Build a Weekly Pipeline page in Space. Ask in chat to schedule the Monday refresh, then check it under Scheduled. Find Pause, Activity and Scheduled and note what each stops.
steps:
  - title: Create the dot
    time: 3 min
    who: you
  - title: Only needed plugins
    time: 4 min
    who: you
  - title: Write and enter rules
    time: 9 min
    who: you
  - title: Weekly Pipeline page
    time: 5 min
  - title: Schedule, then verify
    text: Under Scheduled
    time: 5 min
    who: you
  - title: Find the off switches
    time: 4 min
    who: you
source: Exercise 3, steps 1 to 8
note: Times are estimates
:::

## Done when

- [ ] Every rule uses one of the four behaviors, and sends, shares and deletes are "Ask before"
- [ ] Money, logins and signatures are "Hand off to me"
- [ ] Only the plugins your Job Spec needs are connected, with no payment tools
- [ ] The Weekly Pipeline page exists (or is fully planned) with a verified schedule
- [ ] You know what Pause does not stop, and where to stop scheduled runs

:::coached
**For 1-on-1 coaching clients.** Put the dot to work with your real pipeline.

1. Run the Weekly Pipeline page for two Mondays and compare it to your own records.
2. Add one project the dot moves forward between your conversations (for example, updating a proposal template as your offer changes), with a gate before anything is shared.
3. If you work with a contractor, decide what they may see in Space and test sharing with view-only access.

**Bring to your session:** the rulebook, two weeks of the page, and notes on any surprises in Activity.

**Your coach will:**
- Check your rules for gaps and conflicts
- Review the page for accuracy against your records
- Help you decide whether a dot or another agent owns this job long term
:::

:::figure
id: result
kind: table
eyebrow: What step 7 finds
title: Your off switches, and what each one stops
alt: Pause in the profile menu stops the current main task, but not delegated tasks or scheduled runs. Activity is where you stop delegated tasks and answer waiting requests. Scheduled is where you change or turn off recurring runs like the Monday refresh. Delete removes the dot's memory and tasks, but doesn't undo anything already done in your apps.
columns: Switch | Stops | Doesn't stop
rows:
  - Pause | The current main task | Delegated tasks, scheduled runs
  - Activity | Delegated tasks, waiting asks | Scheduled runs
  - Scheduled | Recurring runs | Work in progress
  - Delete | Memory, tasks, conversations | Changes already made
source: Exercise 3, step 7
:::

