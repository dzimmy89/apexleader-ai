---
module: 1
lesson_number: 3
course: claude-for-founders
template: v3
---

# Exercise 3: Connect Your Workspace and Write the Access Policy

:::key-concept
At the end Claude is linked to your Gmail, Google Calendar and Google Drive with safe settings. You have a one-page policy that says what Claude may and may not do there. And you have sorted a real inbox with its help.
:::

**Time:** 25 minutes · **You'll need:** A Claude account, a business Google account (or a new one for practice), your Company HQ Project · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 25 minutes
title: Where you start, and what you'll have in 25 minutes
alt: You start with Claude cut off from your inbox, calendar and files. You finish with Gmail, Calendar and Drive connected through your business account, every tool set to always allow, needs approval or blocked, a written connector access policy saved in Company HQ with red flags for prompt injection, an inbox triage, and both the approve and deny paths tried.
before:
  label: Where you start
  title: Claude can't see your apps
  items:
    - A business Google account, or a practice one
    - Your Company HQ Project
after:
  label: What you'll have
  title: Connected, with a written policy
  items:
    - Gmail, Calendar and Drive on your business account
    - Every tool set to allow, approval or blocked
    - A connector access policy in Company HQ
    - An inbox triage, and both approve and deny tried
source: Exercise 3
:::

## Warm-up

:::checkpoint
Q: Which setting is right for Gmail's send tool for a solo founder?
- [ ] Always allow, so Claude can reply to customers quickly
- [x] Needs approval, so you review every email before it goes out
- [ ] It doesn't matter because Claude only drafts
Why: Anything that leaves the business needs a human click. Needs approval keeps the speed of drafting while you stay the one who sends.
:::

## Steps

1. **Pick the Google account.** Use your business account. If you are using the sample business, make a new free Google account for practice and send it a few test emails.

2. **Connect.** In a chat inside Company HQ, click **+**, hover over **Connectors** and connect Gmail, Google Calendar and Google Drive. A connector is a built-in link between Claude and another app. Sign in on Google's own screen.

   You should see the three connectors listed as connected.

3. **Set permissions.** Open **Customize > Connectors**. Set:
   - reading and drafting: always allow
   - send, create event, update event and upload: needs approval
   - delete, trash and external share: blocked

4. **Ask for your policy:**

```text
Write a one-page CONNECTOR ACCESS POLICY for my business. Use these rules:
business accounts only, OAuth sign-in only, least access per task, reads allowed,
sends/creates/changes need my approval, deletes and external shares blocked,
no tool may move money, monthly review of connected apps. Add a short section
called "Red flags" listing signs of prompt injection. Plain language.
```

5. **Review and save it.** Change anything that does not fit your business. Save it as a file in Company HQ.

6. **Sort your inbox.** This only reads. Send:

```text
Search my Gmail for emails from the last 7 days that need a reply from me.
Make a table: sender, topic, urgency, suggested next step. Do not draft or send.
```

   You should see a table of emails that need a reply from you.

7. **Draft one reply.** Pick one email and ask Claude to draft a reply. Check that it saves as a draft or asks before sending. Send it yourself, or delete it.

8. **Try yes and no.** Ask Claude to suggest two focus blocks on next week's calendar. Approve one and deny the other.

   You should see one new event on your calendar, not two.

9. **Set a review date.** Write in your policy the date you will next check your connectors.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 25 minutes, step by step
alt: Two minutes to choose the account, four to connect Gmail, Calendar and Drive through Google's own screen, four to set every tool's permission, five to have Claude write the connector policy and save it, three to run a read-only inbox triage, four to draft one reply and send it yourself, and three to approve one focus block and deny another.
steps:
  - title: Pick the account
    text: Business, or a practice account
    time: 2 min
    who: you
  - title: Connect three apps
    text: Through Google's own sign-in
    time: 4 min
  - title: Set tool permissions
    text: Reads allowed, writes approved, deletes blocked
    time: 4 min
    who: you
  - title: Write the policy
    text: Plus red flags for injection
    time: 5 min
  - title: Triage the inbox
    text: Read only, a table
    time: 3 min
  - title: Draft, then you send
    text: Confirm it waits for you
    time: 4 min
    who: you
  - title: Approve one, deny one
    text: Two focus blocks next week
    time: 3 min
    who: you
source: Exercise 3, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **A connector will not connect.** Sign out of other Google accounts in your browser and try again.
- **Claude sent without asking.** Go back to step 3. Send must be set to needs approval.
- **The inbox table is empty.** Widen it: say "last 14 days".

## Done when

- [ ] Gmail, Calendar and Drive are connected through a business or practice account
- [ ] Send, create and change need approval. Delete and external share are blocked
- [ ] Your connector access policy is saved in Company HQ
- [ ] You ran a read-only inbox sort and approved or denied at least one action yourself

:::coached
**For 1-on-1 coaching clients.** Extend the policy to your whole stack:

1. List every app your business uses (CRM, invoicing, social, storage) and mark each as connect read-only, connect with approvals, or never connect.
2. Pick one custom MCP connector you are considering and do the vetting checklist from the lesson on it.
3. Run a week of daily inbox triage and track how many minutes it saves.

**Bring to your session:** your app list with ratings, the MCP vetting notes, and your time log.

**Your coach will:**
- Review the risk rating of each app and the scope you plan to grant
- Help you set up a separate scoped login where an app supports it
- Decide which approvals, if any, you can safely relax
:::

:::figure
id: result
kind: picker
eyebrow: What step 8 shows
title: The two paths every write action can take
alt: When Claude proposes a calendar event, it waits for your approval. If you approve, the focus block is created on your calendar. If you deny, nothing changes and Claude carries on with the chat. Seeing both paths once is how you learn to trust the setting, and to deny anything you did not ask for.
question: Claude proposes a 45-minute focus block next Tuesday at 10am. Approve?
options:
  - name: Approve
    when: It's what you asked for, at a time that works
    text: The event is created on your calendar
  - name: Deny
    when: Wrong time, or an action you didn't ask for
    text: Nothing changes. Claude carries on.
takeaway: Any write you didn't ask for, especially to someone new, gets Deny and a fresh chat.
source: Exercise 3, step 8
:::

A patio builder would use the same settings. The inbox sort would surface quote requests that have waited more than a day.
