---
module: 1
lesson_number: 3
course: always-on-agents
template: v2
checked: 2026-12
---

# Lesson 3: OpenAI Dots and ChatGPT Space

:::key-concept
A dot is OpenAI's always-on agent inside ChatGPT, launched September 29, 2026. It has its own cloud computer, reaches thousands of apps through plugins, learns your preferences, and follows Custom rules you write about what it may do alone. ChatGPT Space is the shared workspace where you, ChatGPT and your dot work on the same pages and files.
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

- Check eligibility and create your first dot
- Connect plugins and write Custom rules that match your approval rule
- Watch, pause and steer your dot through its profile and Activity
- Use ChatGPT Space pages with your dot for shared, recurring work

## Why this matters

If ChatGPT is already your main office, a dot turns it into a staff member. It can keep a project moving between your conversations, check work while you are out, and reach you in ChatGPT, Slack or Microsoft Teams with context that carries across. For a solo founder, the most useful pieces are the Custom rules (your approval rule, enforced) and the Activity view (your daily check).

## Who can get a dot

Checked December 2026:

- **ChatGPT Plus ($20 a month):** added December 2, 2026 and rolling out gradually to adults 18+ in supported regions, now including the European Economic Area, the UK and Switzerland. Support can't turn it on early.
- **ChatGPT Pro (from $100 a month):** included since launch.
- **Business Premium and Business Standard:** in supported regions, subject to workspace eligibility. A Standard seat can create one personal dot.
- **Enterprise, Edu and Healthcare:** generally available. Since November 18, 2026 dots are on by default unless an admin turns them off; billing starts January 14, 2027.
- Rollout is gradual and can take several days to reach your account.
- **Cost:** your first dot is included with your plan. Plus has a raised daily limit for now, which OpenAI says may go down; when you hit it, the dot can still chat but can't start new tasks until the limit resets. OpenAI says you will later be able to add more dots and scale speed or monthly volume; prices for that are not published. Conversations with your dot do not count toward ChatGPT usage limits, but tasks it runs in Codex or ChatGPT Work do.
- **Model:** dots run on GPT-6 Astra.

Also in preview: **specialist dots**, which companies give their own identity and credentials for one defined job, are in focused enterprise pilots. Texting your dot is a **limited beta** for US Pro users.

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

## Create and set up your dot

1. Create your dot in the ChatGPT mobile app (iOS or Android), the desktop app, or desktop web. Mobile web is not supported. You can also launch dots from Codex.
2. Follow the onboarding prompts and name it. The default handle is @yourname-dot.
3. **Connect apps.** On mobile, open your dot's profile, then **Customize > Plugins**. Pick an app, review its permissions, and connect. Plugin permissions control app actions separately from your rules. You can connect Slack and personal email; a dot cannot have its own email address at launch.
4. **Write Custom rules.** On desktop and web: **Settings > Personalization > Custom rules** (under Permissions). On mobile: sidebar, **Customize**, then **Custom rules**. Select **Add**, describe the action, choose a behavior, and save.
5. **Connect channels** such as Slack from the desktop app.

The four rule behaviors:

| Behavior | Use it for |
|---|---|
| Take action without asking | Low-risk internal work, such as saving research notes to a page |
| Take action when you say so | Actions you sometimes request directly, such as creating a calendar hold |
| Ask before taking action | Anything sent to customers, posted, shared or deleted |
| Hand off to you | Logins, contracts, payments, tax or legal steps |

OpenAI's help center labels the second option "Take action if pre-approved" in one place, so the wording in your app may vary. It means: proceed only if you explicitly asked for this action in your prompt.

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

Starter rules for a small business:

```text
Ask before taking action: sending any email, Slack or Teams message to
someone outside my business.
Ask before taking action: creating, editing or sending an invoice or quote.
Ask before taking action: deleting any file, email, page or record.
Hand off to you: anything involving payments, refunds, bank or payroll.
Hand off to you: signing in to a site, accepting terms, or signing documents.
Take action without asking: saving research and summaries to my Space pages.
```

Rules are instructions the dot tries to follow. They do not grant access, they do not override built-in safeguards, and the dot can still make mistakes. Behind them, an automatic **action review** checks anything that could affect your accounts or share information, and decides whether it proceeds, needs your approval, or must be done by you (changing a password always stays with you). When your dot does "proactive research" on its own, its app access is read-only.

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

## Watch and steer: profile, Activity, Take over

- **Activity:** in the desktop app, open your dot's profile and select **Activity**. Work is grouped as **In progress**, **Scheduled** and **Completed**. Open a waiting request to approve, connect an app or sign in.
- **Scheduled:** check each recurring task's instructions, timing and destination. Change the schedule or turn it off here.
- **Its computer:** open it from the profile. Under **Computers** you can **Take over** and later **Return control**.
- **Your laptop:** access to your local computer is off by default. Turn it on with **Allow access** under Computers in the desktop app; turn it off with **Revoke access**. Leave it off unless a job truly needs it.
- **Pause:** open the more options menu (•••) in the profile and select **Pause**. This stops the current main task, not delegated tasks or scheduled runs.
- **Reset or Delete:** permanent. It removes conversations, memories and scheduled tasks, and does not reverse changes already made in your apps.

:::try-it
Write the six starter rules above in your own words for your business, before you even have a dot. If you already have ChatGPT, check **Settings > Personalization** for Custom rules and see what defaults are listed.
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

## ChatGPT Space: where your dot does visible work

ChatGPT Space is a shared, page-based workspace for Pro, Business and Enterprise users. It replaces the old Library and holds Pages, files, presentations and spreadsheets. It launched first on desktop and web, with mobile later.

How you work with your dot in Space:

- Type **@** in a page or comment and choose your dot, or **@ChatGPT**, then your request.
- Select text and use **Ask for change** to rewrite it, then review the edit.
- Type **/** for **Generate**, **Visualize** or **Image** blocks.
- **Recurring work:** the **Keep Updated** feature was not available at launch. To refresh a page on a schedule, ask in chat to set up a scheduled task, then check its timing in **Scheduled** and confirm one real run. Writing "update weekly" on a page does not schedule anything.

A good first Space page for a founder:

```text
@yourname-dot Create a page called "Weekly Pipeline". Pull this week's
new leads and booked calls from my connected email and calendar.
Show a table: name, source, last contact, next step. Do not contact anyone.
Then set up a scheduled task to refresh this page every Monday at 8 a.m.
and tell me when it is set.
```

**Sharing caution:** sharing a page does not expose your private chats or memory, but anything copied from memory onto a shared page is visible to everyone with access. Files uploaded into a page inherit its permissions.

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

:::warning
A dot can be allowed onto your own laptop and can use saved logins on supported sites (with your approval). Keep local access off by default, never connect banking or payment tools, and remember: deleting a dot does not recall messages already sent.
:::

:::checkpoint
Q: You want your dot to keep a "Weekly Pipeline" page in Space fresh every Monday. What actually makes that happen?
- [ ] Typing "update every Monday" at the top of the page
- [x] Asking in chat for a scheduled task, then checking it under Scheduled and confirming a real run
- [ ] Turning on Keep Updated, which shipped at launch
Why: OpenAI's docs say writing a cadence on a page schedules nothing, and Keep Updated was not available at launch.
:::

:::takeaways
- Dots launched September 29, 2026 and reached ChatGPT Plus ($20) on December 2, 2026, alongside Pro, Business and Enterprise
- Custom rules have four behaviors; use "Ask before" for sends and "Hand off" for money and logins
- Check Activity and Scheduled daily; Pause does not stop scheduled runs
- Use Space pages for visible, shared work, and schedule refreshes through chat
:::

## Go deeper

- [Getting started with your dot](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot) - eligibility, setup, plugins, rules, pause and reset
- [Control your dot](https://learn.chatgpt.com/docs/dots/controls) - rule behaviors, action review and Activity
- [Work with agents in Space](https://learn.chatgpt.com/docs/space/agents) - @mentions, Ask for change and recurring work
- [Introducing dots](https://openai.com/index/introducing-dots/) - OpenAI's launch post
- [OpenAI launches Dots and ChatGPT Space](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams) - Space details, sharing and data use
