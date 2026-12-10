---
module: 1
lesson_number: 3
course: one-person-company
template: v3
---

# Exercise 3: Write Your Access and Approval Policy

:::key-concept
At the end you have a one-page Access and Approval Policy. It says which logins each AI helper gets, how much it may do and what needs your yes. You also clean up one risky connection in your real accounts.
:::

**Time:** 30 minutes · **You'll need:** Your Delegation Map and Stack Decision, and the sign-in for your email and one business app, such as invoicing or your calendar · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with apps that may share your main password and no written rule for what an agent may do. You finish with an Access and Approval Policy, an access method and level for every app, a four-part approval rule with money in Never, product controls, one cleanup done and off-switch steps written down.
before:
  label: Where you start
  title: Keys to everything, rules in your head
  items:
    - Agents that could use your main password
    - Old apps still connected to your email
    - No written line between draft and send
after:
  label: What you'll have
  title: An Access and Approval Policy
  items:
    - An access method and level for every app
    - A four-part approval rule with money in Never
    - The rule mapped to your product's real controls
    - One unused connection removed, two-factor confirmed
    - Off-switch steps for every tool
source: Exercise 3
:::

:::video
id: opc-ex3-setup
kind: exercise-setup
status: paused
src: /learn/video/one-person-company/opc-ex3-setup.mp4
captions: /learn/video/one-person-company/opc-ex3-setup.vtt
poster: /learn/video/one-person-company/opc-ex3-setup.jpg
transcript: One agent, a handful of apps, and not one of them using your main password. Let's write the policy that keeps it that way. In this exercise you'll write an access and approval policy. List every app your first agent job needs. For each, choose the access method: an official connector, a separate limited user, or you log in yourself through the secure handoff. Then set the level: read, draft or act. Clean one thing now: remove an unused app from your email, and confirm two-factor is on. Write your approval rule in four parts, with money under never, and map it to your product's real controls. Finally, write down your off switch. So: which apps does your agent get, at what level, and what does it never do? Pause here and write your policy.
:::

## Warm-up

:::checkpoint
Q: Your agent asks you to type a two-factor code into the chat so it can finish logging in. What do you do?
- [ ] Type the code in chat; it expires soon anyway
- [x] Use the product's secure handoff, such as Take over in Grok Bot or Duet's separate password form, and enter it yourself
- [ ] Turn off two-factor so the agent never gets stuck
Why: Codes and passwords never go in ordinary chat. The products hand these steps back to you through a secure screen.
:::

## Steps

:::figure
id: ways-in
kind: picker
eyebrow: Step 2 · choose the access method
title: Three ways in, best first
alt: For each app, use the first method it supports. An official connector, so the agent gets a token and never your password. A separate limited user such as ops@yourbusiness.com with a viewer or editor role. Or you log in yourself through the secure handoff screen. Then set the level to read, draft or act.
question: For each app, use the first one it supports
options:
  - name: 1. Official connector
    tag: Best
    when: your tool lists a connector for the app
    text: The agent gets a token, not your password
  - name: 2. A separate limited user
    tag: Next best
    when: the app allows a second user with limited rights
    text: ops@yourbusiness.com with a viewer or editor role
  - name: 3. You log in yourself
    tag: Last resort
    when: neither of the above exists
    text: Through the product's secure handoff screen, never in chat
action: "Then write the level for each app: read, draft or act."
source: Exercise 3, steps 1 and 2
:::

1. **List your apps.** Write every app your first AI job needs, from Exercise 1.

2. **Choose how the AI gets in.** For each app, pick the first that works:
   - an official connector, which is a built-in link between the AI and the app
   - a separate user with limited rights, such as ops@yourbusiness.com
   - "I log in myself" through the product's secure screen

3. **Set the level.** Next to each app write read, draft or act.

4. **Clean one thing now.** Open your email account's security page. Find the list of connected apps. Remove any you no longer use. Check that two-step sign-in is on for your main email.

   You should see a shorter list of connected apps.

5. **Write the approval rule.** Paste this into an AI chat and fill in the brackets:

```text
Help me write an approval rule for my AI agent. Business: [business].
Agent job: [paste brief from Exercise 1]. Apps and access: [paste step 2].
Use four sections: Do alone / Ask me first / Hand to me / Never.
Rules I require: anything sent outside the business or posted publicly is
"Ask me first"; logins, two-factor codes, contracts and payments are
"Hand to me"; moving money and deleting records are "Never".
Keep it under 150 words, plain language.
```

   You should see a rule with four parts: Do alone, Ask me first, Hand to me and Never.

6. **Match it to your product.** Under the rule, write how you will enter it:
   - Claude Duet: built-in approvals for send, pay, sign and delete. Note which connectors you will turn on. Leave Link and Shop Pay off.
   - Dots: one **Custom rule** per line, using "Ask before taking action" or "Hand off to you".
   - Grok Bot: **Ask first** rules in Settings, General, Auto-review. Prefer **Allow once**.
   - Chat or desktop tools: paste the rule into the project or custom instructions.

7. **Write your off switch.** One line per tool: how to pause it, how to disconnect its apps and where its scheduled jobs live.

8. **Save it** as "Access and Approval Policy" next to your Delegation Map.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 30 minutes, step by step
alt: Four minutes to inventory your apps, four to choose an access method and level for each, four to clean one thing in your email security page, seven to write the approval rule with AI, five to map it to product controls, four to write the off switch and two to save the policy.
steps:
  - title: Inventory your apps
    text: Connector, second user, or neither
    time: 4 min
  - title: Choose method and level
    text: Read, draft or act
    time: 4 min
    who: you
  - title: Clean one thing now
    text: Remove an unused app, confirm two-factor
    time: 4 min
    who: you
  - title: Write the approval rule
    text: Do alone, Ask me first, Hand to me, Never
    time: 7 min
  - title: Translate to product controls
    text: Duet approvals, dot Custom rules, Grok Bot Ask first
    time: 5 min
  - title: Write the off switch
    text: Pause, disconnect, where scheduled tasks live
    time: 4 min
  - title: Save the policy
    text: Next to your Delegation Map
    time: 2 min
source: Exercise 3, steps 1 to 7
note: Times are estimates
:::

## If you get stuck

- **An app has no connector and no second user.** Choose "I log in myself". The AI does not get that password.
- **You are unsure of a level.** Start at read. Raise it later when you trust the work.
- **You cannot find connected apps.** Search your email provider's help for "third-party access".

## Done when

- [ ] Every app has a way in and a level, and none uses your main password
- [ ] The approval rule has all four parts and puts money in "Never"
- [ ] You matched the rule to your product's real controls
- [ ] You removed one unused connection and checked two-step sign-in on your main email
- [ ] Your off-switch steps are written down

:::example
title: See an example result
Here is the policy for the billing assistant from the sample business's first brief. The user name is an example.

:::video
id: opc-ex3-reveal
kind: exercise-reveal
status: paused
src: /learn/video/one-person-company/opc-ex3-reveal.mp4
captions: /learn/video/one-person-company/opc-ex3-reveal.vtt
poster: /learn/video/one-person-company/opc-ex3-reveal.jpg
transcript: For Rolling Ledger, the billing assistant gets two apps and never sees a password. Here's the example policy. The invoicing app gets a separate viewer user, so the agent can read overdue invoices and nothing more. Gmail connects through Claude's official connector at the draft level, so reminders land as drafts. The bank isn't connected at all. The rule has four parts. Do alone: read invoices and draft reminders. Ask me first: sending any email, or changing an invoice. Hand to me: logins, codes, refunds and payment questions. Never: move money, delete records, or share client data. For the cleanup, the founder removed an old scheduling app and confirmed two-factor on the main email. And the off switch is written down: disconnect Gmail in Claude, and remove the agent's user from the invoicing app. That's a policy you can set up today.
:::

:::figure
id: result
kind: table
eyebrow: Example result · Rolling Ledger
title: What the billing assistant can touch
alt: Example access for the Rolling Ledger billing assistant. The invoicing app through a separate viewer user at read level. Gmail through Claude's official connector at draft level. The bank is not connected and is never allowed. It asks before any email is sent or invoice changed.
columns: App | Access method | Level | Password shared?
rows:
  - Invoicing app | Separate viewer user | Read | No
  - Gmail | Claude's official connector | Draft | No
  - Bank | Not connected | Never | No
takeaway: Two apps, zero passwords. It asks before any email is sent or any invoice changes.
source: Exercise 3, example result
note: Example user names
:::

| App | Access method | Level |
|---|---|---|
| Invoicing app | Separate user, billing-agent@rollingledger.example, viewer role | Read |
| Gmail | Claude's official Gmail connector | Draft |
| Bank | Not connected | Never |

**Cleaned up:** removed an old social-scheduling app from the Google account and confirmed two-step sign-in is on.

```text
APPROVAL RULE for Billing assistant
Do alone: read overdue invoices, draft reminder emails, save drafts in Gmail.
Ask me first: sending any email; any change to an invoice.
Hand to me: logins, two-factor codes, refunds, payment questions from clients.
Never: move money, delete records, share client data outside Gmail and the
invoicing app.
When unsure: stop and ask.

PRODUCT CONTROLS
Claude: only the Gmail connector enabled; built-in approvals cover send and
delete; Link and Shop Pay stay disconnected.

OFF SWITCH
Claude: disconnect Gmail in Claude's connector settings.
Invoicing app: remove the billing-agent user.
```

A patio builder's policy would look much the same: the quoting app at read, email at draft and the bank never connected.
:::

:::coached
**For 1-on-1 coaching clients.** Stress-test the policy on your real stack.

1. Create the separate agent user or connector for one real app at read-only level.
2. Write three "bad day" scenarios (a misread email, a wrong recipient, a prompt hidden in a web page) and note which part of your policy stops each.
3. Draft a short note to clients or contractors if an agent will appear in shared tools under its own name.

**Bring to your session:** the policy, the scenarios, and screenshots of your connector or user settings (with no passwords visible).

**Your coach will:**
- Walk the scenarios with you and close any gaps
- Review the access level for each app against the job
- Confirm your off switch works before the agent goes live
:::
