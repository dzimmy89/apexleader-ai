---
module: 1
lesson_number: 4
course: always-on-agents
template: v3
checked: 2026-12
needs: always-on-agents/1
pairs: ai-marketing/3, ai-accounting/2
---

# Lesson 4: Grok Bots: Department Staff

:::key-concept
Grok Bot from SpaceXAI gives you lasting helpers. Each Bot has a name and a job, and it learns your work over time. It works on a computer online, with a browser and files. You can run several Bots at once and teach each one a routine that repeats on a schedule. Think of them as a small department. There is one catch: all your Bots share one computer and its logins.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Always-On Agents · Lesson 4 of 5
title: From weekly portal chores to a small department of Bots
alt: Many small-business tools have no good connector, like a niche booking system or a supplier portal. Grok Bots work in them by logging in and clicking, then repeat the routine weekly. The lesson covers plans and status, creating a Bot with a job, teaching a routine, setting Ask first rules and handling logins, and organizing several Bots without over-sharing the one computer they share.
start:
  title: Portal chores
  text: Sites with no connector, every week.
steps:
  - title: Create a Bot
    text: A name, a job, a stop
  - title: Teach a routine
    text: Once, then on schedule
  - title: Ask first rules
    text: And logins handed to you
end:
  big: Department
  text: Bots that share one computer, planned so that's safe.
source: Always-On Agents, Lesson 4
:::

## What you'll be able to do

- Know which plans include Grok Bot
- Create a Bot, give it a job and teach it a routine
- Set approval rules and handle logins safely
- Organize several Bots as a department without sharing too much access

## Before you start

You need:

- The X Subscription at Premium, $30 a month, or higher. Check [grok.com/pricing](https://grok.com/pricing) before you buy.
- One dull web chore you repeat every week, on a site whose login is safe to share with a Bot
- About 45 minutes

## Why this matters

Many small business tools have no official link to AI. Think of a niche booking system, a supplier's website or an old invoicing site.

Grok Bots work in those by signing in and clicking like a person. Then they repeat the routine every week.

That covers the dull, repeat web work other AI helpers cannot reach.

## Plans and status

- **Status.** Grok Bot started as a test version on August 11, 2026. It became **Grok Bot 1.0** on November 11, 2026.
- **Plans.** Grok Bot is part of **The X Subscription**, which bundles Grok, Grok Bot, Grok Build and X Premium. The pricing page lists Free, Plus at $8, Premium at $30, Super at $100 and Ultra at $200 a month. Grok Bot comes with Premium and up.
- **One Bot or many.** A single-person plan gets one Primary Bot. Shared Team Bots, Slack and Microsoft Teams are for Team and Enterprise plans.
- **Usage.** Plans include a weekly allowance, shared across Grok, Grok Bot and Grok Build.
- **Where it runs.** Apps for Mac, Windows and Linux computers, and for iPhone, iPad and Android. You reach the same Bot from all of them.

## Step 1: Create a Bot and give it a job

The app changes quickly. Check the Get started page for the exact screens.

1. Install the Grok Bot app. Sign in with the account that holds your X Subscription.
2. Create a Bot. Name it after its role, such as "Ops-Billing".
3. Describe its job in one message. Say clearly where it must stop. Use this as a pattern:

:::figure
id: create
kind: flow
eyebrow: Create a Bot and give it a job
title: Four steps to a working Bot
alt: Install the Grok Bot app and sign in with the account that holds your plan. Create a Bot named after its role, such as Ops-Billing. Describe its job in one message, explicit about where it must stop. When it needs an app it asks, using a connector where one exists or opening the site in its browser and handing you the login.
steps:
  - title: Install and sign in
    icon: download
    who: you
  - title: Name it by role
    text: Ops-Billing
    icon: tag
    who: you
  - title: One job message
    text: Including where it stops
    icon: message-square
    who: you
  - title: It asks for access
    text: Connector, or a login you complete
    icon: key-round
source: Lesson 4, Create a Bot
:::

```text
Your name is Ops-Billing. Your job: every Monday, log in to our invoicing
site, export last week's paid and unpaid invoices to a spreadsheet in
/workspace/billing, and send me a summary: totals, overdue clients,
anything odd. You may read and export. You may NOT send invoices,
email clients, change records or touch payment settings. If a login,
2FA code or CAPTCHA appears, hand it to me.
```

4. When the Bot needs an app, it asks. Where there is no official link, it opens the site in its browser and hands you the login.

You should see the Bot confirm its job and ask for the access it needs.

## Step 2: Set your approval rules

Grok Bot checks actions before they run. This is called **Auto-review**.

1. Open **Settings → General → Auto-review**.
2. Add these **Ask first** rules:

```text
Ask first: sending any email or message outside the business.
Ask first: publishing or posting anything.
Ask first: deleting files, records or emails.
Ask first: changing permissions, settings or account details.
Ask first: accepting terms or anything that looks like a purchase.
```

You should see five Ask first rules saved.

How the rules work:

- **Ask first** rules always stop a matching action for your approval.
- **Allow automatically** rules let a matching action go ahead only if the review finds no other reason to stop.
- If both match, Ask first wins.

When a Bot asks, you choose **Allow once**, **Always allow** or **Deny**. Choose Allow once for anything that matters.

If the work started without you, such as a scheduled routine, the request runs out after about 10 minutes and the action does not run. Ask the Bot to try again when you are back.

:::figure
id: review
kind: compare
eyebrow: Auto-review
title: Ask first versus Allow automatically
alt: Grok Bot's auto-review has two kinds of rule. Allow automatically lets matching actions proceed only if the review finds no other reason to stop. Ask first always stops matching actions for your approval, and wins if both match. When asked, choose Allow once for anything sensitive. Approvals from unattended work expire after about 10 minutes and the action doesn't run.
before:
  label: Allow automatically
  title: Proceeds if review agrees
  items:
    - Narrow, low-risk actions only
    - Review can still stop it
after:
  label: Ask first
  title: Always stops for you
  items:
    - Wins when both rules match
    - Choose Allow once for anything sensitive
    - Unattended approvals expire in ~10 min
source: Lesson 4, Approvals
:::

## Step 3: Handle a login

Bots hand passwords, sign-in codes, "prove you are human" tests and payment confirmations back to you.

1. When the Bot stops at a login, select **Take over** in the chat.
2. Type the password or code yourself.
3. Select **I'm done**.
4. Tell the Bot to continue.

You should see the Bot carry on from the signed-in page.

Never send a password or code in chat.

:::figure
id: takeover
kind: flow
eyebrow: Logins
title: How a login gets handed back to you
alt: When a Bot hits a password, passkey, two-factor code, CAPTCHA or payment confirmation, it hands the step to you. Select Take over in the conversation or open the computer and Take control. Complete the step yourself, select I'm done, and tell the Bot to continue. Never send passwords or codes in chat.
steps:
  - title: Bot hits a login
    text: Password, 2FA, CAPTCHA
    icon: lock
  - title: Take over
    icon: hand
    who: you
  - title: You complete it
    icon: key-round
    who: you
  - title: I'm done, continue
    icon: play
takeaway: Never send passwords or codes in chat.
source: Lesson 4, Logins
:::

## Step 4: Teach a routine

A routine is a set of steps the Bot saves and repeats on a schedule. It keeps running when your app, laptop or phone is closed.

:::figure
id: routine
kind: timeline
eyebrow: Teach a routine
title: From one walkthrough to a trusted schedule
alt: Do the task once with the Bot, narrating each step and why. Ask it to write the steps back as a checklist and fix anything wrong. Save it as a skill and set the schedule. Watch the first two scheduled runs closely before trusting it. Pause the routine whenever the website or your process changes. Routines keep running when your devices are closed.
items:
  - when: Once
    title: Do it together, narrating why
  - when: Then
    title: It writes the steps back
    text: You fix anything wrong
  - when: Save
    title: Skill plus schedule
  - when: Runs 1 and 2
    title: Watch closely
    tone: signal
  - when: Site changes
    title: Pause and re-teach
    tone: muted
source: Lesson 4, Teach a routine
:::

1. Do the chore once together. Explain each step and why it matters.
2. Ask the Bot to write the steps back as a checklist. Fix anything wrong.
3. Ask it to save the routine and set the schedule.
4. Watch the first two scheduled runs closely.
5. Pause the routine whenever the website or your process changes.

You should see the routine listed with its day and time.

## The shared computer

This is the most important thing to understand.

All your Bots share one computer online. They share its files, its signed-in browser and its app logins. Each Bot has its own screen and its own chat. But a login one Bot uses is open to every Bot.

SpaceXAI's own guide says it plainly: do not treat separate Bots as a security wall.

:::figure
id: shared
kind: org
eyebrow: The shared computer
title: Separate Bots, one computer and its logins
alt: All your Bots share one cloud computer, with its files, browser sessions and app logins. Ops-Billing logs into the invoicing site, Ops-Leads uses the booking tool and draft-only email, and Ops-Research browses the public web. Each has its own screen and conversation, but any login one Bot uses is available to every Bot, so separate Bots are not a security boundary.
top:
  title: One shared cloud computer
  text: Files, browser sessions, logins
  icon: server
nodes:
  - name: Ops-Billing
    role: Invoicing site
    text: Read or export role
  - name: Ops-Leads
    role: Booking tool, email
    text: Draft-only
  - name: Ops-Research
    role: Public web
    text: Can still reach every login above
takeaway: Separate Bots are not a security boundary.
source: Lesson 4, SpaceXAI docs
:::

**Your own computer.** Running on your own machine is a separate setting, **Execution on Local Computer**. The choices are Ask every time, Always allow or Never allow. Unless a job needs your machine, choose Never allow or Ask every time.

## Organize Bots as a department

On plans with several Bots, they can work at the same time, message each other and pass jobs along. A three-Bot department might look like this.

| Bot | Job | Logins it needs |
|---|---|---|
| Ops-Billing | Weekly invoice export and overdue summary | Invoicing site (read or export role) |
| Ops-Leads | Daily check of the booking form inbox, draft replies | Booking tool, draft-only email |
| Ops-Research | Weekly competitor and pricing scan | None (public web) |

Because they share one computer, the department's access is as wide as its widest login.

Put only accounts on the shared computer that every Bot may safely use. Use limited users for each app. Sign out of anything you no longer need.

If a job truly needs a sensitive login, ask whether a Bot should do it at all.

:::try-it
List three web chores you repeat each week on sites with no AI link. For each, write the login it needs and whether that login is safe for every Bot to share. Cross off any that fail.
:::

:::warning
Never sign the Bots' shared computer in to your bank, payroll, payment processor or tax account. Every Bot could use that session. Payments and money stay with you.
:::

## If it goes wrong

- **The routine pulled the wrong report.** The website changed. Pause the routine, teach the new steps and watch the next run.
- **An approval shows as Expired.** It waited more than about 10 minutes. Ask the Bot to try again.
- **The Bot is stuck at a login.** Select **Take over** and sign in yourself.
- **You ran out of weekly allowance.** Run fewer routines, or run them less often.

:::checkpoint
Q: Your Ops-Research Bot only browses public sites. Ops-Billing is logged into your invoicing site. What can Ops-Research reach?
- [ ] Nothing, each Bot is fully isolated
- [x] The invoicing site too, because all Bots share one computer and its browser sessions
- [ ] Only what you approve with Always allow
Why: Bots share files, browser sessions and logins on one computer, so separate Bots are not a security boundary.
:::

:::takeaways
- Grok Bot 1.0 arrived on November 11, 2026. It comes with The X Subscription from Premium, $30, and up.
- Teach a routine once, save it, schedule it and watch the first runs.
- Use Ask first rules and Allow once. Unattended requests run out in about 10 minutes.
- All Bots share one computer and its logins. Plan access for the whole department.
:::

## Go deeper

- [Grok Bot overview](https://docs.x.ai/grok-bot/overview) - Bots, the shared computer and routines
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Auto-review, Take over and removing access
- [Grok Bot FAQ](https://docs.x.ai/grok-bot/faq) - plans, weekly allowance and what Bots cannot do
- [Grok Bot is now included with more plans](https://x.ai/news/grok-bot-more-plans) - the August 26, 2026 plan change
- [SpaceXAI Grok Bot is live](https://memeburn.com/spacexai-grok-bot-ai-agent/) - launch coverage and early limits
