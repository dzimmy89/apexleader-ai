---
module: 1
lesson_number: 3
course: always-on-agents
template: v3
checked: 2026-12
needs: always-on-agents/1
pairs: always-on-agents/5, ai-sales/5
---

# Lesson 3: OpenAI Dots and ChatGPT Space

:::key-concept
A dot is OpenAI's always-on agent inside ChatGPT. It launched on September 29, 2026. It has its own computer online and reaches thousands of apps. It learns what you like, and it follows Custom rules you write about what it may do alone. ChatGPT Space is the shared workspace where you, ChatGPT and your dot work on the same pages and files.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Always-On Agents · Lesson 3 of 5
title: From ChatGPT as an office to a staff member who works in it
alt: If ChatGPT is already your main office, a dot turns it into a staff member that keeps projects moving between conversations. The lesson checks who can get a dot, creates one with plugins, writes Custom rules that enforce your approval rule, uses Activity and Take over to watch and steer it, and puts shared work on ChatGPT Space pages. You finish with a dot that asks before it sends.
start:
  title: An office, no staff
  text: Work stops between conversations.
steps:
  - title: Create a dot
    text: Plus, Pro or Business
  - title: Write Custom rules
    text: Ask before, hand off
  - title: Watch Activity
    text: Daily, with Scheduled
end:
  big: Staff member
  text: Keeps projects moving, and asks before anything leaves.
source: Always-On Agents, Lesson 3
:::

## What you'll be able to do

- Check whether you can get a dot, and create your first one
- Link apps and write Custom rules that match your approval rule
- Watch, pause and steer your dot
- Use ChatGPT Space pages with your dot for shared, repeat work

## Before you start

You need:

- A ChatGPT Plus, Pro or Business plan. Dots are still reaching Plus accounts, so yours may not show yet.
- The ChatGPT app on your phone or computer
- The job you wrote in Lesson 1
- About 40 minutes

No dot yet? Do Step 2 on paper. Your rules will be ready when it arrives.

## Why this matters

If ChatGPT is already your main office, a dot turns it into a staff member. It keeps a project moving between your chats and checks work while you are out.

For a one-person business, two parts matter most. Custom rules are your approval rule, enforced. The Activity view is your daily check.

## Who can get a dot

This was checked in December 2026.

- **ChatGPT Plus, $20 a month.** Added December 2, 2026. It is reaching adults in supported regions bit by bit, now including Europe and the UK. Support cannot turn it on early.
- **ChatGPT Pro, from $100 a month.** Included since launch.
- **Business plans.** In supported regions.
- **Cost.** Your first dot comes with your plan. Plus has a raised daily limit for now, which OpenAI says may go down. When you hit it, the dot can still chat but cannot start new jobs until the limit resets.

Texting your dot is a small test for US Pro users only.

:::figure
id: access
kind: table
eyebrow: Who can get a dot
title: Dot access, December 2026
alt: ChatGPT Plus is getting dots gradually from December 2, 2026, including in Europe and the UK. Pro has had them since launch. Business Premium and Standard get them in supported regions. Enterprise, Edu and Healthcare have them on by default. Specialist dots are in enterprise pilots, and texting your dot is a limited beta for US Pro users. Your first dot is included with your plan.
columns: Plan | Status
rows:
  - ChatGPT Plus | Rolling out from Dec 2
  - ChatGPT Pro | Included
  - Business Premium, Standard | Supported regions
  - Enterprise, Edu, Healthcare | On by default
  - Specialist dots | Enterprise pilots
  - Texting your dot | Limited beta, US Pro
source: Lesson 3, OpenAI help center, December 2026
:::

## Step 1: Create your dot and link apps

1. Open the ChatGPT app on your phone or computer, or ChatGPT on a computer browser. A phone browser will not work.
2. Follow the prompts to create your dot and name it.
3. On your phone, open your dot's profile, then **Customize > Plugins**. A plugin is OpenAI's name for a link to an app.
4. Pick one app, such as your email. Review what it can do, and connect.

You should see your dot's profile with one app linked.

Link only what your Lesson 1 job needs.

## Step 2: Write your Custom rules

1. On a computer, open **Settings > Personalization > Custom rules**. On your phone, open the sidebar, then **Customize**, then **Custom rules**.
2. Select **Add**. Describe the action, choose a behavior and save.

There are four behaviors.

| Behavior | Use it for |
|---|---|
| Take action without asking | Low-risk internal work, such as saving research notes to a page |
| Take action when you say so | Actions you sometimes request directly, such as creating a calendar hold |
| Ask before taking action | Anything sent to customers, posted, shared or deleted |
| Hand off to you | Logins, contracts, payments, tax or legal steps |

OpenAI's help pages call the second one "Take action if pre-approved" in one place, so the wording in your app may differ.

:::figure
id: rules
kind: bars
eyebrow: The four rule behaviors
title: From most freedom to none
alt: Dots' Custom rules have four behaviors, from most freedom to least. Take action without asking suits low-risk internal work like saving research notes. Take action when you say so suits things you sometimes request, like a calendar hold. Ask before taking action covers anything sent to customers, posted, shared or deleted. Hand off to you covers logins, contracts, payments, tax and legal steps.
unit: level of freedom
items:
  - label: Take action without asking, research notes
    value: 4
    display: Free
  - label: When you say so, calendar holds
    value: 3
    display: On request
  - label: Ask before, sends, posts, deletes
    value: 2
    display: Ask first
    tone: signal
  - label: Hand off to you, logins, money, contracts
    value: 1
    display: Yours
    tone: bad
note: Rules guide the dot; the automatic action review still checks risky actions
source: Lesson 3, Custom rules
:::

3. Add these six starter rules, in your own words:

```text
Ask before taking action: sending any email, Slack or Teams message to
someone outside my business.
Ask before taking action: creating, editing or sending an invoice or quote.
Ask before taking action: deleting any file, email, page or record.
Hand off to you: anything involving payments, refunds, bank or payroll.
Hand off to you: signing in to a site, accepting terms, or signing documents.
Take action without asking: saving research and summaries to my Space pages.
```

You should see six rules listed.

Rules are instructions the dot tries to follow. They do not grant access, and the dot can still make mistakes.

Behind your rules, an automatic **action review** checks anything that could affect your accounts or share information. It decides if the action goes ahead, needs your approval or must be done by you. Changing a password always stays with you.

:::figure
id: review
kind: flow
eyebrow: Behind your rules
title: How an action gets checked
alt: When a dot wants to act, your Custom rules apply first, but they don't grant access or override safeguards. Then an automatic action review checks anything that could affect your accounts or share information. It decides whether the action proceeds, needs your approval, or must be done by you. Changing a password always stays with you, and proactive research is read-only.
steps:
  - title: The dot wants to act
    icon: zap
  - title: Your Custom rules
    icon: list-checks
  - title: Automatic action review
    icon: shield-check
  - title: Proceed, ask, or hand off
    text: Passwords always come to you
    icon: user-check
    who: you
source: Lesson 3, Custom rules
:::

:::figure
id: starter
kind: checklist
eyebrow: Starter rules
title: Six Custom rules for a small business
alt: Six starter Custom rules for a small business. Ask before sending any email, Slack or Teams message outside the business. Ask before creating, editing or sending an invoice or quote. Ask before deleting any file, email, page or record. Hand off anything involving payments, refunds, bank or payroll. Hand off signing in, accepting terms or signing documents. Saving research to Space pages can go ahead.
items:
  - status: ask
    title: Messages outside the business
  - status: ask
    title: Invoices and quotes
  - status: ask
    title: Deleting anything
  - status: no
    title: Payments, refunds, bank, payroll
    text: Hand off to you
  - status: no
    title: Sign-ins, terms, signatures
    text: Hand off to you
  - status: pass
    title: Research saved to Space pages
source: Lesson 3, starter rules
:::

## Step 3: Watch and steer

1. In the ChatGPT app on your computer, open your dot's profile and select **Activity**.

You should see work grouped as **In progress**, **Scheduled** and **Completed**.

2. Open any waiting request to approve it or sign in.

Learn these controls. All are on the dot's profile.

- **Scheduled.** Shows each repeat job with its instructions and timing. Change or turn off a schedule here.
- **Its computer.** Under **Computers** you can **Take over**, and later **Return control**.
- **Your own computer.** Access is off unless you turn it on with **Allow access**. Leave it off unless a job truly needs it. Turn it off with **Revoke access**.
- **Pause.** Open the more options menu (•••) and select **Pause**. This stops the current main job. It does not stop scheduled runs.
- **Reset or Delete.** These are for good. They remove chats, what the dot remembers and scheduled jobs. They do not undo changes already made in your apps.

:::figure
id: steer
kind: cards
eyebrow: Watch and steer
title: Five controls on your dot's profile
alt: Five controls on your dot's profile. Activity groups work as In progress, Scheduled and Completed. Scheduled shows each recurring task to change or turn off. Its computer lets you Take over and Return control. Your laptop access is off by default and should stay off. Pause stops only the current main task, not delegated tasks or scheduled runs, and Delete doesn't undo app changes.
items:
  - title: Activity
    tag: Daily check
    text: In progress, Scheduled, Completed.
    icon: activity
    key: true
  - title: Scheduled
    text: Change timing or turn tasks off.
    icon: calendar-clock
  - title: Its computer
    text: Take over, then Return control.
    icon: monitor
  - title: Your laptop
    tag: Off by default
    text: Leave it off.
    icon: laptop
  - title: Pause
    text: Doesn't stop scheduled runs.
    icon: pause
source: Lesson 3, Watch and steer
:::

## Step 4: Use a Space page with your dot

ChatGPT Space is a shared workspace made of pages. It is for Pro, Business and Enterprise users, on a computer first. It holds pages, files, presentations and spreadsheets.

On a page you can:

- Type **@** and choose your dot, then type your request.
- Select text and use **Ask for change** to rewrite it. Then review the edit.

1. In Space, type this on a new page, with your own dot's name:

```text
@yourname-dot Create a page called "Weekly Pipeline". Pull this week's
new leads and booked calls from my connected email and calendar.
Show a table: name, source, last contact, next step. Do not contact anyone.
Then set up a scheduled task to refresh this page every Monday at 8 a.m.
and tell me when it is set.
```

2. Open **Scheduled** on your dot's profile and check the timing.
3. Wait for one real run and check the page.

You should see a "Weekly Pipeline" page with a table, and a Monday job under Scheduled.

Writing "update weekly" on a page does not schedule anything. You have to ask for a scheduled job in chat.

**Take care when sharing.** Sharing a page does not show your private chats. But anything the dot copies onto a shared page can be seen by everyone with access.

:::try-it
Write the six starter rules in your own words for your business, even before you have a dot. If you already use ChatGPT, look under **Settings > Personalization** for Custom rules.
:::

:::warning
A dot can be allowed onto your own computer and can use saved logins on some sites, with your approval. Keep access to your computer off. Never link banking or payment tools. Deleting a dot does not take back messages it already sent.
:::

## If it goes wrong

- **You cannot find dots in ChatGPT.** They may not have reached your account yet. It can take days.
- **The dot did something a rule should have stopped.** Make the rule narrower and clearer. Check Activity for what it did.
- **You paused it, but a job still ran.** Pause does not stop scheduled runs. Turn the schedule off under Scheduled.
- **The page did not refresh on Monday.** No scheduled job was set. Ask for one in chat and check Scheduled.

:::checkpoint
Q: You want your dot to keep a "Weekly Pipeline" page in Space fresh every Monday. What actually makes that happen?
- [ ] Typing "update every Monday" at the top of the page
- [x] Asking in chat for a scheduled task, then checking it under Scheduled and confirming a real run
- [ ] Turning on Keep Updated, which shipped at launch
Why: OpenAI's docs say writing a cadence on a page schedules nothing, and Keep Updated was not available at launch.
:::

:::takeaways
- Dots launched on September 29, 2026, and reached ChatGPT Plus on December 2, 2026.
- Custom rules have four behaviors. Use "Ask before" for sends and "Hand off" for money and logins.
- Check Activity and Scheduled daily. Pause does not stop scheduled runs.
- Use Space pages for shared work, and set refreshes through chat.
:::

## Go deeper

- [Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) - who can get one, setup, rules, pause and reset
- [Control your dot](https://learn.chatgpt.com/docs/dots/controls) - rule behaviors, action review and Activity
- [Work with agents in Space](https://learn.chatgpt.com/docs/space/agents) - @mentions, Ask for change and repeat work
- [Introducing dots](https://openai.com/index/introducing-dots/) - OpenAI's launch post
- [OpenAI launches Dots and ChatGPT Space](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams) - Space details, sharing and data use
