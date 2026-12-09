---
module: 1
lesson_number: 5
course: google-gemini
template: v3
checked: 2026-12
needs: google-gemini/1, google-gemini/4
pairs: always-on-agents/1, claude-for-founders/4
---

# Lesson 5: Gems and Agents

:::key-concept
Gems were Gemini's saved custom assistants. Google is replacing them with skills. A skill is a saved set of instructions you call with a slash. Agents go a step further. An agent does work in the background, on a timer, across your apps. Give each one a narrow job and the least access it needs. You approve anything that leaves the business.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 5 of 5
title: From retyping instructions to work done while you're with a customer
alt: The first AI win is a good answer, the second is never retyping instructions, the third is work done while you're with a customer. The lesson moves your best Gems to skills before Google retires Gems, writes a skill that does a repeat job your way, sets up a background Task with clear approval rules, and covers Gemini Enterprise and the Gemini agent for work.
start:
  title: Retyped every time
  text: And nothing happens while you're out.
steps:
  - title: Gems to skills
    text: Before Gems retire
  - title: Write a skill
    text: Always, never, output
  - title: Tasks with rules
    text: Don't send, don't delete, don't buy
end:
  big: While you're out
  text: Work done in the background. Anything that leaves waits for you.
source: Google Gemini, Lesson 5
:::

## What you'll be able to do

- Explain what is happening to Gems, and move your best ones to skills
- Write a skill that makes Gemini do a repeat job your way every time
- Set up a background task in the Gemini app with clear approval rules
- Understand what Google offers businesses: Gemini Enterprise and the Gemini agent for work

## Before you start

You need:

- The Gemini app, set up as in Lesson 1
- One request you type again and again
- About 40 minutes

The background task in Step 2 needs Google AI Pro or Ultra on a personal account.

## Why this matters

Your first win with AI is a good answer. Your second is never retyping the instructions. Your third is work done while you are with a customer.

Skills give you the second. Tasks give you the third.

But an AI that can read your inbox and act in your browser is also a new kind of risk. This lesson shows how to get the help without handing over the keys.

## From Gems to skills

On September 30, 2026, Google announced **skills**. They are saved instructions that work in the Gemini app and, over time, in most Workspace apps.

Unlike Gems, skills work inside your normal chat. You can use several in one request, such as a "brand voice" skill plus a "client email" skill. They use the open SKILL.md format, so a skill you wrote for another AI tool can often be brought over.

How you use them:

- Type **/** in the typing box, then the skill's name.
- Or let Gemini apply a skill by itself when your request matches it.
- Add reference files to a skill, such as a price list or a style guide.

These are the dates Google gave for Gems.

| When | What happens |
|---|---|
| Now | Gems still work in the Gemini app. Skills are rolling out (Gemini app from October 13, 2026; Workspace apps delayed). |
| November 17, 2026 | Gems move to the Settings panel. Google says Gems support ends for personal accounts in November. |
| No sooner than March 1, 2027 | Gems stop working for Workspace business and enterprise accounts and are migrated to draft skills. |

Do not wait for Google to move your Gems for you. Rebuild your two or three best ones as skills now, and test them. Skills in the Gemini app do not carry over to Workspace apps, so create them in each place you need them.

:::figure
id: gems
kind: timeline
eyebrow: From Gems to skills
title: When Gems stop working
alt: On September 30, 2026 Google announced skills, reusable instructions you can stack in one chat and call with a slash. Skills reached the Gemini app on October 13. On November 17 Gems move to the Settings panel and support ends for personal accounts. No sooner than March 1, 2027, Gems stop working for Workspace business accounts and migrate to draft skills. Rebuild your top Gems now.
items:
  - when: Sep 30
    title: Skills announced
    text: Stackable, called with a slash
  - when: Oct 13
    title: Skills in the Gemini app
    text: Workspace apps delayed
  - when: Nov 17
    title: Gems move to Settings
    text: Support ends for personal accounts
    tone: bad
  - when: Mar 1, 2027+
    title: Gems stop for Workspace
    text: Migrated to draft skills
takeaway: Rebuild your two or three most-used Gems as skills now, and test them.
source: Lesson 5, Google Workspace Updates
:::

## Step 1: Write a good skill

A skill is a short instruction document. Write it like notes for a new assistant.

1. In the Gemini app, open **Customize** and start a new skill.
2. Paste this and change it to fit your repeat job:

```text
Name: client-reply
Purpose: Draft replies to client emails for my bookkeeping business.
Always:
- Use plain American English, short sentences, warm but direct.
- Answer the client's question first, then one clear next step with a date.
- Sign off as "Sam" with no title.
Never:
- Quote prices that aren't in the attached price list.
- Promise a turnaround faster than 3 business days.
- Give tax advice; say "I'll check with your accountant" instead.
Output: a subject line and a reply under 150 words.
```

3. Save it.
4. In a chat, type **/** and pick your skill. Paste in a real email.

You should get a reply that follows your Always and Never rules.

5. Test it on three real emails. Each time it gets something wrong, add one line to the skill.

:::figure
id: skill
kind: annotated
eyebrow: Write a good skill
title: A client-reply skill, part by part
alt: The client-reply skill has a purpose, drafting replies to bookkeeping client emails. Its Always list sets plain warm language and answering first with one dated next step. Its Never list bans prices not in the attached price list, turnarounds under 3 business days, and tax advice. Its output is a subject and reply under 150 words. Test with three real emails and add a line each time it slips.
lang: text
code: |
  Purpose: Draft replies to client emails for my bookkeeping business. [1]
  Always: answer the question first, then one next step with a date. [2]
  Never: quote prices that aren't in the attached price list. [3]
  Output: a subject line and a reply under 150 words. [4]
notes:
  - title: Purpose
    text: The trigger. Gemini applies it when a prompt matches.
  - title: Always
    text: How every reply is shaped.
  - title: Never
    text: Prices, fast turnarounds, tax advice.
  - title: Output
    text: Short enough to review in seconds.
source: Lesson 5, Write a good skill
:::

## Step 2: Set up a background task

In the Gemini app you will see **Chat** and **Task** by the typing box, and a **Scheduled** page for repeat jobs. This feature launched in May 2026 as Gemini Spark.

A task is a goal Gemini works on in the background. Examples are tidying an inbox, watching prices or building a researched spreadsheet.

Google's rules: Google AI Pro or Ultra, a personal Google account, age 18 or older. It is not offered in the EEA, UK, Switzerland or Nigeria. You can run up to 15 tasks at once.

:::figure
id: task
kind: annotated
eyebrow: Tasks
title: A first background task, with the fences in it
alt: A first Gemini Task runs every Monday at 7am. Its scope is Gmail from the last 7 days, looking for unanswered messages from potential customers. Its output is a Google Sheet with sender, date, the ask and a suggested reply. Its fences say don't send anything and don't change or archive any emails. Tasks need AI Pro or Ultra on a personal account.
lang: text
code: |
  Every Monday at 7am: [1]
  my Gmail from the last 7 days, unanswered potential customers. [2]
  Make a Google Sheet: sender, date, ask, suggested reply. [3]
  Don't send anything. Don't change or archive any emails. [4]
notes:
  - title: When
    text: A Scheduled task, up to 15 at once.
  - title: Scope
    text: One label of mail, one week.
  - title: Output
    text: Something you review, not something sent.
  - title: The fences
    text: Start every task this way.
source: Lesson 5, Tasks
:::

1. By the typing box, choose **Task**.
2. Paste this first task:

```text
Every Monday at 7am: look through my Gmail from the last 7 days for messages from potential customers that I haven't replied to.
Make a Google Sheet with sender, date, what they asked, and a suggested reply.
Don't send anything. Don't change or archive any emails.
```

3. Open the **Scheduled** page.

You should see your task listed with its day and time.

Google says Gemini asks for your review before it sends a message, changes your data, buys something, submits a web form or signs in. Keep it that way.

Google also warns that tasks are experimental. A web page can hold hidden instructions that mislead the AI. Supervise any task that matters.

## Google's agents for business

If you run your business on Google Workspace, two offers matter.

**Gemini Enterprise.** Google's AI platform for business. The Business edition is for small teams of up to 300 people. It includes the Gemini app and notebooks for business, links to tools such as Google Workspace and Microsoft 365, a builder for automated steps that needs no code and ready-made Google agents. See the [plans page](https://gemini.google/subscriptions/) for prices and trials.

**Gemini agent for work.** Announced October 8, 2026. You give it a goal. It researches, writes documents and manages helper agents over hours or days. You will be able to @mention it in Gmail, Docs, Sheets, Slides and Chat. Managers can create lasting agent "coworkers" with their own Workspace account, email, calendar and Drive. It started as a private preview. Google says agents only see files shared with them, every action is logged and admins can set spending limits.

For a one-person business, the coworker pattern is the one to watch. An agent with its own account is easier to limit and to switch off than one that uses yours.

:::figure
id: business
kind: compare
eyebrow: Google's agents for business
title: Gemini Enterprise and the Gemini agent for work
alt: Gemini Enterprise Business, for up to 300 seats, includes the Gemini app and notebooks for business, connectors to Workspace, Microsoft 365 and HubSpot, a no-code Workflow Builder and prebuilt agents. The Gemini agent for work, announced October 8, 2026 in private preview, takes a goal for hours or days, is @mentioned in Workspace apps, and can be an agent coworker with its own account, easier to scope and switch off.
before:
  label: Available now
  title: Gemini Enterprise, Business
  items:
    - Up to 300 seats
    - Connectors, Workflow Builder
    - Prebuilt Google agents
after:
  label: Private preview
  title: Gemini agent for work
  items:
    - A goal, worked on for hours or days
    - '@mention in Gmail, Docs, Sheets'
    - A coworker with its own account
takeaway: An agent with its own account is easier to scope and switch off than one using yours.
source: Lesson 5, Gemini at Work, October 8, 2026
:::

## Your agent safety rules

These apply to any agent, Google's or anyone else's.

:::figure
id: rules
kind: checklist
eyebrow: Your agent safety rules
title: Five rules for any agent, Google's or anyone's
alt: Give every agent its own login, never your main password. Share only the folders, labels and apps the job needs. Make anything that sends, posts, publishes, signs or changes money wait for your click. Never let an agent pay bills, move funds or enter card details. Review its log weekly and turn off tasks you no longer need.
items:
  - status: pass
    title: Own login
    text: Never your main password
  - status: pass
    title: Least access
    text: Only the folders, labels and apps needed
  - status: ask
    title: Approval rule
    text: Sends, posts, signs or money waits for you
  - status: no
    title: Money movement
    text: No bills, transfers or card details
  - status: check
    title: Review the log weekly
source: Lesson 5, Your agent safety rules
:::

1. **Own login.** Give an agent its own account or connection. Never your main password.
2. **Least access.** Share only the folders, labels and apps the job needs.
3. **Approval rule.** Anything that sends, posts, publishes, signs or changes money waits for your click.
4. **No moving money.** Agents never pay bills, move funds or enter card details.
5. **Review the log.** Check what it did each week. Turn off tasks you no longer need.

:::try-it
Pick the request you have typed most this month. Turn it into a skill with "Always", "Never" and "Output" parts. Then call it with / on a real example.
:::

:::warning
A background agent can act when you are not watching. Never give it banking access. Never put passwords or card numbers in a task chat. Take over the browser and type them yourself. Start every new task with "don't send, don't delete, don't buy" until you have seen it work.
:::

## If it goes wrong

- **You cannot find skills.** They are still rolling out. Check the release notes, and keep your Gem for now.
- **There is no Task option.** It needs AI Pro or Ultra on a personal account, in a country where it is offered.
- **The task did something you did not expect.** Pause it on the Scheduled page. Add a "Don't" line and run it again.
- **The skill ignores a rule.** Move that rule to the top of the Never list and make it shorter.

:::checkpoint
Q: You want Gemini to prepare weekly follow-up emails for leads. Which setup fits the safety rules?
- [ ] A task that sends the follow-ups automatically so nothing slips
- [x] A scheduled task that drafts the emails in a sheet or as drafts, and you review and send them
- [ ] Give the agent your main Google password so it can log in to everything it needs
Why: Anything that leaves the business needs a human click. Drafting is the agent's job; sending is yours.
:::

:::takeaways
- Skills replace Gems. You call them with /. Rebuild your best Gems now.
- Tasks, once called Gemini Spark, run background and timed work on AI Pro and Ultra personal accounts.
- Gemini Enterprise and the Gemini agent for work bring agents with their own accounts to Workspace businesses.
- Own login, least access, your approval for anything that leaves, and agents never move money.
:::

## Go deeper

- [Introducing skills in the Gemini app and Workspace, plus what's next for Gems](https://workspaceupdates.googleblog.com/2026/09/skills-gemini-app-workspace.html) - dates and plans for skills and the end of Gems
- [Let skills in Gemini tackle your most repetitive tasks](https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/) - how skills work and how to call them
- [Manage your tasks and workflows in Gemini Apps](https://support.google.com/gemini/answer/17094507) - rules, approvals and safety notes for Tasks
- [Google Cloud unveils persistent Gemini agents](https://venturebeat.com/orchestration/google-cloud-unveils-persistent-gemini-agents-for-long-running-tasks-and-they-get-their-own-gmail-calendar-and-drive-storage) - VentureBeat on the Gemini agent for work
- [Google AI plans](https://gemini.google/subscriptions/) - Gemini Enterprise editions
