---
module: 1
lesson_number: 4
course: always-on-agents
template: v3
---

# Exercise 4: Design a Bot Department and Teach One Routine

:::key-concept
At the end you have a small team of up to three Grok Bots planned on one sheet. Each has a job and logins that are safe to share. You set the rules for when a Bot must ask you first, and you teach one Bot a weekly routine.
:::

**Time:** 35 minutes · **You'll need:** a plan with Grok Bot (the X Subscription from Premium up, or an older SuperGrok or Cursor plan), or any AI chat for the planning path; one web app you use weekly · **Builds on:** Lesson 4

## Warm-up

:::checkpoint
Q: You plan two Bots: one for public research, one that exports reports from your invoicing site. What is true about their logins?
- [x] Both can use the invoicing login, because all Bots share one computer and its browser sessions
- [ ] Only the billing Bot can reach the invoicing site
- [ ] Each Bot needs its own separate cloud computer, which you set per Bot
Why: Grok Bot gives each user one shared computer; Bots get separate screens and chats, not separate logins.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with weekly chores in websites that have no AI connector. You finish with a Department Sheet of up to three Bots, each with one job, a schedule, sites, a login role and a gate, every shared login past the any-Bot test with no money logins, Ask first rules on sends, posts, deletes, settings and purchases, and one routine scripted and taught.
before:
  label: Where you start
  title: Portal chores by hand
  items:
    - Five weekly web chores
    - Sites with no connector
after:
  label: What you'll have
  title: A small department
  items:
    - Up to three Bots, one job each
    - Logins safe for any Bot
    - Ask first rules
    - One routine, scripted and taught
source: Exercise 4
:::

1. **List web chores.** Write five weekly tasks you do on websites. The best ones are sites AI cannot connect to any other way: booking systems, supplier sites, invoicing sites.

2. **Design the department.** Choose up to three chores. Each one is a Bot:

```text
BOT NAME | JOB (one line) | TRIGGER/SCHEDULE | SITES | LOGIN ROLE | GATE
```

3. **Run the shared-login test.** Every login on the shared computer can be used by every Bot. For each login, ask: "Would I be OK if any of my Bots used this?" If no, drop that job or use a read-only role. Bank, payroll, payment and tax logins always fail.

4. **Set Ask first rules.** Go to **Settings → General → Auto-review**. On the planning path, write them down:

```text
Ask first: sending email or messages outside the business
Ask first: publishing or posting anything
Ask first: deleting files, records or emails
Ask first: changing settings, permissions or account details
Ask first: anything that looks like a purchase or accepting terms
```

   Set **Execution on Local Computer** to Never allow or Ask every time, unless a job needs your laptop.

5. **Script the routine.** Write it for your most useful Bot before you teach it:

```text
ROUTINE: [name], runs [day/time]
1. Open [site]. If a login, 2FA or CAPTCHA appears, hand it to me (Take over).
2. Go to [page]. Filter to [criteria].
3. Export or copy [data] to /workspace/[folder]/[file name with date].
4. Summarize: [totals, exceptions, anything odd].
5. Send me the summary. Do not change, send or delete anything in [site].
```

6. **Teach it.** Do the routine once with the Bot and say each step as you go. Ask it to write the steps back as a checklist. Correct the list. Save it as a skill and set the schedule. On the planning path, paste the script into a chat and ask which steps are unclear or could break if the site changes.

   You should see the routine listed with its next run time.

7. **Watch two runs.** Note anything you did not expect. An approval raised while you are away expires after about 10 minutes. Look for **Expired** cards.

8. **Save it together.** Keep the Department Sheet, the rules and the routine script in one place.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 35 minutes, step by step
alt: List five weekly web chores. Design up to three Bots with a job, schedule, sites, login role and gate. Run the shared-login test and drop any job that fails. Set Ask first rules and keep local execution off. Script the most valuable routine, teach it to the Bot, and watch two runs, checking for Expired approval cards.
steps:
  - title: Five web chores
    time: 4 min
    who: you
  - title: Design the department
    time: 6 min
    who: you
  - title: Shared-login test
    text: Drop what fails
    time: 4 min
    who: you
  - title: Ask first rules
    time: 4 min
    who: you
  - title: Script, then teach
    time: 10 min
    who: you
  - title: Watch two runs
    text: Check for Expired cards
    time: 7 min
source: Exercise 4, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **A site shows a login, a code or a "prove you are human" box.** Take over and do that part yourself. Never paste a password into the chat.
- **The Bot clicks the wrong thing after the site changes.** Do the routine with it again and save the new steps.
- **A login fails the shared test.** Ask the site for a view-only user. If there is none, keep that job for yourself.

## Done when

- [ ] Each Bot has one job, a schedule, sites, a login role and a gate
- [ ] Every shared login passed the "any Bot could use this" test, with no money logins
- [ ] Ask first rules cover sends, posts, deletes, settings and purchases
- [ ] One routine is scripted step by step, with a handoff for logins
- [ ] The routine is taught and run once, or reviewed for weak steps on the planning path

:::figure
id: result
kind: table
eyebrow: What step 3 looks like
title: Rolling Ledger's shared-login test
alt: Rolling Ledger's shared-login test. The invoicing site with a read or export role passes, since any Bot could safely use it. The booking tool with draft-only email passes. The public web needs no login. The bank login fails, as do payroll, payment and tax logins, so those jobs are dropped. Every Bot can use every login on the shared computer.
columns: Login | Any Bot could use it? | Keep
rows:
  - Invoicing site, export role | pass | yes
  - Booking tool, draft-only email | pass | yes
  - Public web, no login | pass | yes
  - Bank, payroll, payments, tax | fail | no
takeaway: Money logins always fail. Every Bot could use that session.
source: Exercise 4, step 3
:::

A patio builder might have one Bot check the supplier's site each Monday for paver prices and stock. View-only login. No ordering.

:::coached
**For 1-on-1 coaching clients.** Run a real department for a week.

1. Put two Bots live on real routines and keep a run log: date, result, approvals, expired cards, errors.
2. Have one Bot hand work to the other (for example, Research passes a list to Leads for draft replies) and check the handoff.
3. Write your removal checklist: routines to pause, sites to sign out of, connectors to revoke.

**Bring to your session:** the run log, the Department Sheet and the removal checklist.

**Your coach will:**
- Review your shared-login risks and tighten roles
- Debug any routine that failed or drifted
- Decide which Bot to promote, retrain or retire
:::
