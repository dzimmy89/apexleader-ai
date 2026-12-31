---
module: 1
lesson_number: 3
course: one-person-company
template: v3
checked: 2026-12
needs: ai-basics/5
pairs: ai-sales/8, claude-for-founders/3
---

# Lesson 3: Logins, Access and Approval Rules

:::video
id: opc-l3-overview
kind: overview
status: paused
src: /learn/video/one-person-company/opc-l3-overview.mp4
captions: /learn/video/one-person-company/opc-l3-overview.vtt
poster: /learn/video/one-person-company/opc-l3-overview.jpg
transcript: An agent with your main email password misreads one thread, and every client gets the wrong message before you wake up. Ten minutes of setup prevents that. This is The One-Person Company, lesson three: logins, access and approval rules. In this lesson: four rules that keep an always-on agent safe. One: separate logins. Use an official connector or a separate limited user, and never share your main password. Two: least access. Start read only, then drafts, then narrow actions, and widen only when the agent has earned it. Three: a written approval rule. What it does alone, what it asks about, what it hands to you, and what it never does. Four: know your off switch before you turn it on. And remember: stopping an agent doesn't undo what it did. That's why the approval rule matters most. First, logins.
:::

:::key-concept
An AI helper is only as safe as the access you give it. Never give it your main password. Give it the least access its job needs, and write down what it must ask you about first. Anything that leaves the business or touches money needs your yes.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Start Here · Lesson 3 of 4 · free
title: From one shared password to agents that can't hurt you
alt: You start with agents that could use your main password and act while you sleep. The lesson sets four rules, separate logins, least access, a written approval rule and a known off switch. You finish with each agent on its own login, an approval rule entered into the product, and a way to stop it.
start:
  title: Agents with the keys to everything
  text: One misread thread could email every client before you wake up.
steps:
  - title: Separate logins
    text: Connectors or a limited user, never your main password
  - title: Least access, then an approval rule
    text: Read first, then drafts. Write what it does alone, asks about, never does
  - title: Know your off switch
    text: How to pause it, and what stopping doesn't undo
end:
  big: 10 minutes
  text: Of setup per agent, which prevents almost every horror story.
source: The One-Person Company, Lesson 3
note: Free course
:::

## What you'll be able to do

- Connect an AI helper to an app without sharing your password
- Start with read-only access and widen it slowly
- Write an approval rule in plain words
- Switch a helper off, and know what that does not undo

## Before you start

You need about 12 minutes and the name of one app you would let a helper see, such as your email or your invoicing app. Nothing to pay.

This lesson matters most once a helper can act on its own. If you only use a chat today, read it anyway. The rules are easier to set before you need them.

## Why this matters

When an employee has a bad day, you lose an afternoon. When a helper holding your main email password misreads a message, it could write to every client before you wake up.

Always-on agents work while you sleep. That is the point, and it is the risk. Ten minutes of setup prevents almost every horror story.

## Rule 1: Never your main password

There are three safe ways to let a helper into an app. Use the first one that is offered.

1. **The official connector.** You press Connect, the app's own sign-in screen opens, and you approve it there. The helper gets a pass that works only for that app. It never sees your password.
2. **A separate user for the helper.** If there is no connector, add a second user in that app, such as ops@yourbusiness.com, with limited rights. Most invoicing and customer apps let you add a "viewer".
3. **You type the password yourself, on the secure screen.** Sometimes a helper reaches a sign-in page. The good ones stop and hand that step to you, on a separate screen.

Never type a password or a sign-in code into the chat itself.

:::figure
id: ways-in
kind: picker
eyebrow: Rule 1 · separate logins
title: How the agent signs in, best way first
alt: Three ways to give an agent access, best first. An official connector, so the agent gets a token and never your password. A separate limited user such as ops@yourbusiness.com, for apps without a connector. Or you type the password yourself in the product's secure screen when the agent reaches a login page.
question: Use the first one the app supports
options:
  - name: 1. Official connector
    tag: Best
    when: the app has a Claude connector, ChatGPT plugin or Grok Bot connector
    text: You approve access on the app's own screen. The agent gets a token, not your password
  - name: 2. A separate user
    tag: Next best
    when: there's no connector but the app allows more users
    text: ops@yourbusiness.com with a viewer or editor role
  - name: 3. You type it yourself
    tag: Last resort
    when: the agent hits a login page
    text: Duet's separate form, Grok Bot's Take over, or a dot's saved login. Never ordinary chat
source: Lesson 3, Rule 1
asof: Oct 2026
:::

:::video
id: opc-l3-logins
kind: inline
status: paused
src: /learn/video/one-person-company/opc-l3-logins.mp4
captions: /learn/video/one-person-company/opc-l3-logins.vtt
poster: /learn/video/one-person-company/opc-l3-logins.jpg
transcript: Your agent needs to get into your apps. Your password never needs to go with it. There are three safe ways in, in this order. First, an official connector or plugin. You approve access on the app's own sign-in screen, and the agent gets a token, not your password. Second, a separate account for the agent, like ops at your business dot com, with a viewer or editor role. Third, when an agent hits a login page, you type the password yourself, in a secure screen. Claude Duet gives you a separate form. Grok Bot lets you take over, sign in, then press I'm done. And one rule applies everywhere: never type a password, a one-time code or an API key into ordinary chat. Next: how much access to give.
:::

## Rule 2: Least access

Start small. Widen only when it has earned trust.

| Stage | What it can do | Example |
|---|---|---|
| Week 1: read only | Read and sum up | Reads your inbox and lists who needs a reply |
| Weeks 2 to 4: draft | Make drafts you review | Writes replies and saves them as drafts |
| Later: small actions | Do low-risk things alone | Files receipts in a folder |
| Never | Move money, sign, delete records, change passwords | Stays with you |

:::figure
id: stages
kind: timeline
eyebrow: Rule 2 · least access
title: Least access, stage by stage, for an inbox agent
alt: An inbox agent starts read only in week 1 and sends a morning list of who needs a reply. In weeks 2 to 4 it drafts replies you review. Later it does narrow, low-risk actions alone, such as filing receipts. Moving money, signing, deleting records and changing passwords never move to the agent.
items:
  - when: Week 1
    title: Read only
    text: Reads your inbox and sends a morning list of who needs a reply
  - when: Weeks 2-4
    title: Drafts you review
    text: Drafts replies and saves them as drafts in Gmail
  - when: Later
    title: Narrow actions alone
    text: Files receipts into a folder, adds holds for internal work
  - when: Never
    title: Money, signing, deleting, passwords
    text: Stays with you, however good the agent gets
    you: true
takeaway: Grok Bots start with no access at all, and all your Bots share one computer. A bank login for one is a bank login for all.
source: Lesson 3, Rule 2
:::

One thing to watch with Grok Bots: all your Bots share one computer and its sign-ins. If one Bot is signed in to an app, every Bot is. So never sign that computer in to your bank.

## Rule 3: Write an approval rule

An approval rule says what the helper may do alone, what it must ask about, and what it never does. Write it in plain words first.

```text
APPROVAL RULE for [helper's name]
Do alone: read, sum up, research, make drafts, tidy files in [folder].
Ask me first: any email or message to a customer, supplier or the public;
any post; any quote or invoice; any calendar invite to someone outside
the business; any change to a setting.
Hand to me: sign-ins, security codes, payments, contracts and signatures,
anything about tax, legal or staff.
Never: move money, delete records, share client data outside our apps.
When unsure: stop and ask.
```

:::figure
id: rule
kind: annotated
eyebrow: Rule 3 · the approval rule
title: The four parts of an approval rule
alt: The starter approval rule has four parts. Do alone covers reading, summarizing, research and drafts. Ask me first covers anything sent, posted, quoted or invoiced and any setting change. Hand to me covers logins, codes, payments, contracts, tax and legal. Never covers moving money, deleting records and sharing client data.
file: approval rule
code: |
  APPROVAL RULE for [agent name]
  Do alone: read, summarize, research, create drafts, organize files. [1]
  Ask me first: any email or message to a customer, vendor or the public; [2]
  any social post; any proposal, quote or invoice; any setting change.
  Hand to me: logins, two-factor codes, payments, contracts, signatures, [3]
  anything about taxes, legal or HR.
  Never: move money, delete records, share client data outside our apps. [4]
  When unsure: stop and ask.
notes:
  - title: Do alone
    text: Work that stays inside the business and can be thrown away.
  - title: Ask me first
    text: Anything that leaves the business. Asking for drafts doesn't authorize sending.
  - title: Hand to me
    text: Steps the product hands back through a secure screen.
  - title: Never
    text: Blocked even if the product would allow it.
action: "Enter it in the product: Duet's approvals, a dot's Custom rules, or Grok Bot's Auto-review with Ask first. Prefer Allow once."
source: Lesson 3, Rule 3
:::

Then put it into the product. Each one has a place for it.

| Product | Where the rule goes |
|---|---|
| Claude Duet | It asks before important steps such as sends and payments. Standing rules are in **Settings > Rules**. Leave sends and payments on ask. |
| OpenAI dots | **Custom rules**. Choose "ask before taking action" for anything a customer will see. |
| Grok Bot | **Auto-review**. Set customer messages and anything public to **Ask first**. |

Two habits that apply to all of them:

- Asking for a draft is not permission to send it. Say so in the rule.
- When it asks, choose **Allow once**, not **Always allow**, for anything that matters.

:::video
id: opc-l3-approval-rule
kind: inline
status: paused
src: /learn/video/one-person-company/opc-l3-approval-rule.mp4
captions: /learn/video/one-person-company/opc-l3-approval-rule.vtt
poster: /learn/video/one-person-company/opc-l3-approval-rule.jpg
transcript: Drafting an email doesn't mean permission to send it. Your approval rule makes the difference explicit. Write it in four parts. Do alone: read, summarize, research and create drafts. Ask me first: anything sent to a customer, a vendor or the public, and any post, proposal, quote or invoice. Hand to me: logins, two-factor codes, payments, contracts and signatures. Never: move money, delete records, or share client data outside your apps. Then copy the rule into each product's controls. Claude Duet asks before it sends, pays, signs or deletes. Dots have custom rules. Grok Bot has auto-review, where ask first always wins. For anything sensitive, choose allow once, not always allow. In the exercise, you'll write your own rule.
:::

:::try-it
Open the app you use most for customers. Find the settings page for users or connected apps. Is any old app still connected that you no longer use? Disconnect one thing you do not need.
:::

## Rule 4: Know your off switch

Before you turn a helper on, find out how to turn it off.

- **Disconnect the app.** In the helper's settings, or in the app's own list of connected apps. This always works.
- **Pause or delete its routines.** Scheduled jobs keep running until you stop them.
- **Sign it out.** If it signed in to a website, sign out there too.

:::figure
id: off-switch
kind: table
eyebrow: Rule 4 · the off switch
title: How to stop each agent, and what stopping doesn't do
alt: Claude Duet stops when you disconnect an app but keeps memory of what it saw. A dot's Pause stops the current task but not delegated or scheduled runs, and Reset or Delete doesn't undo actions. Grok Bot stops when you deny, pause routines, sign out and revoke connectors, which doesn't undo what it did. Stopping never undoes past actions.
columns: Agent | How to stop it | What stopping doesn't do
rows:
  - Claude Duet | Disconnect any app in connector settings | It keeps memory of what it already saw
  - OpenAI dots | Pause, then stop runs in Activity and Scheduled | Reset or Delete doesn't undo actions in your apps
  - Grok Bot | Deny, pause routines, sign out, revoke connectors | Actions already taken stay taken
action: Stopping doesn't undo anything, so the approval rule matters more than the off switch.
source: Lesson 3, Rule 4
asof: Oct 2026
:::

Remember this: stopping a helper does not undo what it already did. A sent email stays sent. That is why the approval rule matters more than the off switch.

:::warning
Do not connect a bank, a payment wallet or payroll "just to try it". Some helpers can pay for things after you approve. In this course the rule is simpler. AI helpers never move money. For tax or legal questions about handing over money tasks, ask your accountant or lawyer.
:::

## If it goes wrong

- **A helper asks for your password in the chat.** Say no. Use the connector, or sign in yourself on the secure screen it gives you.
- **There is no connector and no way to add a second user.** Then that app stays off limits. Paste in what the helper needs, by hand.
- **It sent something you did not approve.** Disconnect that app now. Tell the customer plainly. Then tighten the "ask me first" line before you connect it again.
- **You can't find the off switch.** Open the app it connects to, such as Google or your invoicing app. Find "connected apps" or "third-party access" and remove it there.
- **You are not sure what a helper can see.** Ask it: "List every app and folder you can access right now." Then check that against your rule.

:::checkpoint
Q: Your Grok Bot for social media asks for your bank login to "check if the ad payment went through". What should you do?
- [ ] Paste the password in the chat, since it is your own Bot
- [ ] Sign the shared computer in to the bank so all Bots can check payments later
- [x] Say no and check the payment yourself
Why: Your Bots share one computer, so a bank sign-in would be open to every one of them. And money stays with you.
:::

:::takeaways
- Use the official connector or a separate limited user, never your main password
- Start read-only, then drafts, then small actions
- Write the approval rule in plain words, then set it in the product
- Stopping a helper does not undo what it did, so the rule matters most
:::

## Go deeper

- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Auto-review and the shared computer
- [Control your dot](https://learn.chatgpt.com/docs/dots/controls) - custom rules, pause and delete
- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) - approvals, passwords and disconnecting apps
