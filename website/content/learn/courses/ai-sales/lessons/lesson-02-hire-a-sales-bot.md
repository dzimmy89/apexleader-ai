---
module: 1
lesson_number: 2
course: ai-sales
template: v3
checked: 2026-12
needs: always-on-agents/4, ai-sales/1
pairs: ai-marketing/3
---

# Lesson 2: Hire a Sales Bot

:::video
id: sales-l2-overview
kind: overview
status: paused
src: /learn/video/ai-sales/sales-l2-overview.mp4
captions: /learn/video/ai-sales/sales-l2-overview.vtt
poster: /learn/video/ai-sales/sales-l2-overview.jpg
transcript: Twenty thoughtful first emails take a whole afternoon. A Sales Bot does the research and the first draft, and you spend fifteen minutes reviewing. This is AI Sales, lesson two: hire a Sales Bot. In this lesson: one written job, locked-down access, email that lands, the law and the platforms, and reviewing like an editor. The Bot's job is narrow. Each weekday, it takes the next five top-scored leads, confirms each contact email is published on the business's own site, and drafts a short, personal first email into a sheet. Then it stops. It never sends, and it never touches LinkedIn. You review each draft, and you click send, from a domain set up so your email lands in the inbox. Every message carries your real name, a postal address and an easy way to opt out. First, the job description.
:::

:::key-concept
A Sales Bot is an AI helper with one job. It researches the next prospects on your list, drafts a personal first message for each and puts the drafts in front of you. It never sends by itself. You click send, from an email address that is set up to reach inboxes, inside the law and each platform's terms.
:::

:::figure
id: map
kind: lessonmap
track: sales
eyebrow: AI Sales · Lesson 2 of 9
title: From a lost afternoon of emails to 15 minutes of review
alt: Writing 20 thoughtful first emails takes a whole afternoon. The lesson gives a Sales Bot one written job, locks down its login and approvals, checks the email basics that decide whether you land, and applies CAN-SPAM and LinkedIn's rules. You finish reviewing five drafts a morning in about 15 minutes, and nothing sends without your click.
start:
  title: A lost afternoon
  text: 20 first emails take three hours, so they never get written.
steps:
  - title: One job, in writing
    text: Drafted, never sent
  - title: Lock down access
    text: Own login, Ask first on every send
  - title: Land and stay legal
    text: SPF, DKIM, DMARC, CAN-SPAM
end:
  big: 15 min
  text: To review the morning's drafts. The Bot researches and writes. You click send.
source: AI Sales, Lesson 2
:::

## What you'll be able to do

- Set up a Sales Bot with a written job description
- Set approval rules so nothing reaches a prospect without your click
- Check the email basics that decide whether you land in the inbox
- Apply the US email law and LinkedIn's rules to every draft

## Before you start

You need:

- Your scored lead list from Lesson 1
- Grok Bot. It comes with The X Subscription on the Premium plan ($30 a month) and up. Check [grok.com/pricing](https://grok.com/pricing).
- A business email address at your own web address
- About an hour

No Grok Bot? Do steps 1 and 5 in a normal Claude chat. Paste five rows of your list and the job description. The drafts are just as useful.

## Why this matters

Outreach is the job most owners put off. Writing 20 thoughtful first emails takes a whole afternoon.

A Sales Bot does the research and the first draft. You spend 15 minutes reviewing where you used to spend three hours writing.

Outreach is also where AI can do the most harm, fastest. One bad batch of emails can get your address marked as spam or break a law. So you hire the Bot on a short leash.

## Step 1: Give the Bot one job, in writing

Grok Bot's guide says to give each Bot one job, stated in the first message, with a clear point where it stops and waits for you.

1. In Grok Bot, click the **+** button in the sidebar. Name the new Bot "Sales Bot".
2. Paste this as your first message:

```text
You are my Sales Bot. Your one job: turn my lead list into ready-to-review first emails.

Each weekday morning:
1. Open the Google Sheet "Lead list". Take the next 5 rows where Status is "New" and Score is 4 or 5.
2. For each, visit the business's own website and confirm the contact email is published there. If not, set Status to "Needs contact" and skip it.
3. Draft a first email of under 120 words in the "Outreach queue" sheet: one specific detail from their site, one sentence on what I do, one low-effort question. No attachments, no links except my site.
4. Include my business name, postal address and the line "Not interested? Reply 'no thanks' and I won't email again." at the bottom.
5. Set Status to "Drafted" and stop. Never send anything. Never contact anyone on LinkedIn.

Remember these rules for every future task. Ask me if anything is unclear.
```

3. Add a line on your voice: "Short sentences. No exclamation marks. Never claim results we have not delivered."

You should see the Bot confirm its job and ask about anything unclear.

:::figure
id: loop
kind: flow
track: sales
eyebrow: Step 1 · One job
title: The Sales Bot's weekday loop, and where it stops
alt: Each weekday morning the Sales Bot takes the next five New rows scored 4 or 5, confirms each contact email is published on the business's own site, drafts a first email under 120 words with your postal address and opt-out line, sets the row to Drafted and stops. You review and send. It never sends and never touches LinkedIn.
steps:
  - title: Take 5 leads
    text: Status New, Score 4 or 5
    icon: list-checks
  - title: Confirm the email
    text: On the business's own site, or "Needs contact"
    icon: globe
  - title: Draft under 120 words
    text: One real detail, one line on you, one small question
    icon: pencil
  - title: Footer, Drafted, stop
    text: Postal address and opt-out line. Never sends.
    icon: octagon-pause
  - title: You review and send
    text: About 60 seconds a draft
    icon: send
    who: you
takeaway: If you cannot say where a Bot stops, it is not ready to hire.
source: Lesson 2, Step 1
:::

## Step 2: Lock down access and approvals

This step decides whether a Sales Bot is safe.

:::figure
id: access
kind: org
track: sales
eyebrow: Step 2 · Lock down access
title: What the Sales Bot can reach, and what it cannot
alt: The Sales Bot gets its own Google account with only two shared sheets, the Lead list and the Outreach queue. You type passwords and two-factor codes yourself using Open computer. An Ask first rule covers every external email or message. It is never signed in to your bank or accounting app, because all your Bots share one cloud computer.
top:
  title: Sales Bot
  text: Its own Google account, never your main one
  icon: bot-off
nodes:
  - role: Shared
    name: Lead list
    text: Reads New rows, writes Status
    gate: Read and write
  - role: Shared
    name: Outreach queue
    text: Writes drafts for you
    gate: Read and write
  - role: Sign-in
    name: Passwords and 2FA
    text: You type them via Open computer
    gate: You only
    tone: signal
  - role: Any send
    name: Email or message
    text: Allow once or Deny, never Always allow
    gate: Ask first
    tone: signal
  - role: Never
    name: Bank or accounting app
    text: Bots share one computer, so it is not a security boundary
    gate: Off limits
    tone: muted
takeaway: Safest of all, the Bot cannot send. It drafts into a sheet and you send from your own email.
source: Lesson 2, Step 2
:::

1. **Give it its own login.** Make a separate Google account for the Bot. Share only the two sheets it needs.
2. **Type passwords yourself.** When the Bot reaches a sign-in screen, click **Open computer** or **Take over** and type the password. Never paste a password into the chat.
3. **Add an approval rule.** Open **Settings**, then **General**, then **Auto-review**. Add an **Ask first** rule for sending any email or message to anyone outside.

You should see your Ask first rule in the list.

When an approval card appears later, check who it goes to and what it says. Choose **Allow once** or **Deny**. Never click **Always allow** for anything that sends.

All your Bots share one online computer. A file or a login one Bot can see, they all can see. Do not sign that computer in to your bank or your books.

:::warning
The safest setup is a Bot that cannot send at all. It drafts into a sheet. You copy the approved drafts into your own email. An approval stops an action before it runs. It cannot unsend an email.
:::

:::video
id: sales-l2-access
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l2-access.mp4
captions: /learn/video/ai-sales/sales-l2-access.vtt
poster: /learn/video/ai-sales/sales-l2-access.jpg
transcript: This is where a Sales Bot is safe, or not. Start with its own login: a separate Google account, with only the two sheets it needs shared to it. When it reaches a sign-in page, take over and type the password yourself. Then add an approval rule. In Auto-review, set Ask first for sending any external email or message. Ask first beats allow rules, so nothing slips through. And know the limit: all your Bots share one cloud computer, including signed-in browser sessions. Separate Bots are not a security boundary, so never sign that computer in to your bank. The safest setup of all is a Bot that can't send. It drafts into a sheet, and you copy approved drafts into your own email. If you ever let it send, keep Ask first on every message. And if an approval card asks to send twelve at once, deny it. Approve only what you've read. Next: making sure your email lands.
:::

## Step 3: Make sure your email lands

Perfect drafts still fail if mail services think you are a spammer. Three settings prove your email is really from you. They are called SPF, DKIM and DMARC.

| Basic | What it does | What to do |
|---|---|---|
| SPF | Lists which servers may send mail for your domain | One SPF record that includes your email provider |
| DKIM | Signs each message so receivers can verify it | Turn it on in Google Workspace or Microsoft 365 admin |
| DMARC | Tells receivers what to do when checks fail | Start with a `p=none` policy, tighten later |
| Volume | Sudden spikes look like spam | Start at 5 to 10 new emails a day and grow slowly |
| Bounces | Bad addresses hurt your reputation | Only use addresses you traced to a source (Lesson 1) |
| Complaints | People marking you as spam | Google's sender guidelines ask bulk senders to stay under a 0.3% spam rate; aim for near zero |

You do not need to learn how they work. Ask Claude: "Walk me through turning on SPF, DKIM and DMARC for [your email service], one step at a time." Or ask whoever set up your email.

Then send yourself a test email at a Gmail address. Open it, click the three dots and choose **Show original**. You should see PASS next to SPF, DKIM and DMARC.

:::figure
id: basics
kind: table
track: sales
eyebrow: Step 3 · Make sure it lands
title: Six email basics that decide inbox or spam
alt: SPF lists which servers may send for your domain, so keep one record that includes your provider. DKIM signs each message, so turn it on in Workspace or Microsoft 365. DMARC tells receivers what to do when checks fail, so start at p=none. Start volume at 5 to 10 new emails a day. Use only sourced addresses to avoid bounces. Keep spam complaints near zero, well under Google's 0.3 percent.
columns: Basic | What it does | What to do
rows:
  - SPF | Lists who may send for your domain | One record that includes your provider
  - DKIM | Signs each message | Turn it on in Workspace or Microsoft 365
  - DMARC | Says what to do when checks fail | Start at p=none, tighten later
  - Volume | Spikes look like spam | 5 to 10 new emails a day, grow slowly
  - Bounces | Bad addresses hurt reputation | Sourced addresses only (Lesson 1)
  - Complaints | People marking you as spam | Near zero, well under 0.3%
highlight: Volume
source: Lesson 2, Step 3. Google email sender guidelines
:::

## Step 4: Follow the law and the platforms

**The US email law, CAN-SPAM.** The FTC says it covers email from one business to another too. Every sales email needs:

- An honest From name and subject line
- A real postal address
- A clear way to opt out, honored within 10 business days

You stay responsible when a tool or an AI sends for you. The FTC's guide says each email that breaks the law can cost up to $53,088.

Add a tab called "Do not contact" to your lead sheet. Tell the Bot to check it before every draft.

Canada, the EU and the UK are stricter. They often require consent first. Check with a lawyer before you email people there.

:::figure
id: canspam
kind: checklist
track: sales
eyebrow: Step 4 · CAN-SPAM covers B2B too
title: Every commercial email the Bot drafts needs these
alt: CAN-SPAM covers business-to-business email. Every commercial email needs honest From, Reply-To and subject lines, a plain statement that it is an offer, a valid postal address and a working opt-out honored within 10 business days. You stay responsible even when an agent drafts or sends. Each violating email can cost up to 53,088 dollars. Canada, the EU and the UK often need consent first.
items:
  - title: Honest From, Reply-To and subject
    status: pass
  - title: Clear that it is an offer
    text: A plain, honest pitch does this
    status: pass
  - title: A valid postal address
    status: pass
  - title: A working opt-out
    text: Honor it within 10 business days, and log it on Do not contact
    status: pass
  - title: "\"The agent sent it\""
    text: You stay responsible either way
    status: no
  - title: Canada, the EU or the UK
    text: Often consent first. Check with a lawyer.
    status: ask
takeaway: Up to $53,088 per violating email, per the FTC guide.
source: FTC, CAN-SPAM Act compliance guide
:::

**LinkedIn.** Its terms ban tools that act on the site for you, and that covers automatic messages and connection requests. Accounts get restricted for it. Keep your Sales Bot off LinkedIn.

:::video
id: sales-l2-law
kind: inline
status: paused
src: /learn/video/ai-sales/sales-l2-law.mp4
captions: /learn/video/ai-sales/sales-l2-law.vtt
poster: /learn/video/ai-sales/sales-l2-law.jpg
transcript: Every message your Bot drafts has to follow the law, and the platforms. In the US, the CAN-SPAM Act covers business-to-business email too. Every commercial email needs an honest From line and subject, a plain, honest pitch, a valid postal address, and a clear way to opt out, honored within ten business days. You stay responsible even when an agent writes or sends for you, and each violating email can cost up to fifty-three thousand dollars. So keep a do-not-contact tab, and tell the Bot to check it before every draft. Outside the US, rules are stricter, so check before you email people in Canada, the EU or the UK. Then LinkedIn. Its terms ban bots and automation that act on the site for you, including automated messages and connection requests. Accounts get restricted for it. So your Sales Bot stays off LinkedIn entirely. In the exercise, you'll approve your first five drafts.
:::

## Step 5: Review drafts like an editor

Each morning, open the Outreach queue. Give each draft 60 seconds.

:::figure
id: review
kind: picker
track: sales
eyebrow: Step 5 · Review like an editor
title: Sixty seconds a draft, three possible marks
alt: "Give each draft 60 seconds: is the detail true, would you send it yourself, is the ask small, is the footer there? Then mark it. Approved goes out as written. Edit means you change it and note why. Reject means it does not go, with a few words on why. Then ask the Bot to read your notes and remember them."
question: Is the detail true, would you send it, is the ask small, is the footer there?
options:
  - name: Approved
    tag: All four yes
    text: You send it from your own email
  - name: Edit
    tag: Close, not quite
    text: Change it, and note what you changed
  - name: Reject
    tag: Wrong detail or wrong fit
    text: It does not go. Note why in a few words.
action: 'Then tell the Bot: "Read my notes in the Outreach queue and remember what I changed."'
source: Lesson 2, Step 5
:::

1. Is the specific detail true? Click the source.
2. Would I send this if I had written it?
3. Is the ask small and clear?
4. Are the address and the opt-out line there?

Mark each draft Approved, Edit or Reject, with a few words on why. Then tell the Bot: "Read my notes in the Outreach queue and remember what I changed."

Send the approved ones yourself, from your own email.

:::try-it
Write the first three lines of your Sales Bot's job description: its one job, where it gets leads and where it must stop. If you cannot say where it stops, it is not ready to hire.
:::

## If it goes wrong

- **The test email shows FAIL.** Paste the "Show original" text into Claude and ask what to fix.
- **Drafts all sound the same.** Add: "Open with one detail that could only be true of this business."
- **The Bot drafted to a guessed address.** Reject it. Repeat the rule: only emails published on the business's own site.
- **Someone replies "stop".** Add them to "Do not contact" the same day.
- **Your emails go to spam.** Send fewer a day, and check the three settings again.

:::checkpoint
Q: An approval card from your Sales Bot shows it wants to send 12 emails at once. You've reviewed three. What should you do?
- [ ] Click Always allow so future batches go faster
- [ ] Allow once, since the first three looked fine
- [x] Deny, and ask the Bot to put all 12 drafts in the queue so you can review each one
Why: Approval covers the whole action and can't be undone after sending. Only approve what you have actually read.
:::

:::takeaways
- One Bot, one written job, one clear stop: drafted, never sent.
- Its own Google account, passwords typed by you and an Ask first rule on every send.
- Three settings and a slow start decide whether your emails land.
- The US email law covers business email: honest names, a postal address and a working opt-out.
:::

## Go deeper

- [Get started with Grok Bot](https://cursor.com/docs/grok-bot/get-started) - making a Bot, giving it a role and signing in safely
- [Grok Bot approvals, security and privacy](https://docs.x.ai/grok-bot/approvals-security-and-privacy) - Auto Review, Ask first rules and the shared computer
- [CAN-SPAM Act: A Compliance Guide for Business](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) - what the FTC requires
- [Google email sender guidelines](https://support.google.com/mail/answer/81126) - the settings and the spam limits
