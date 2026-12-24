---
module: 1
lesson_number: 2
course: ai-sales
template: v3
---

# Exercise 2: Hire Your Sales Bot and Approve Five Drafts

:::key-concept
At the end you have a Sales Bot with a written job and clear limits. It drafts five first emails a day into a sheet. You read each one, then approve, edit or reject it. You send the good ones yourself.
:::

**Time:** 40 minutes · **You'll need:** your Lead list sheet from Exercise 1, a business email on your own domain, Grok Bot (or Claude, ChatGPT or another AI helper) · **Builds on:** Lesson 2

:::video
id: sales-ex2-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-sales/sales-ex2-setup.mp4
captions: /learn/video/ai-sales/sales-ex2-setup.vtt
poster: /learn/video/ai-sales/sales-ex2-setup.jpg
transcript: One Bot, one queue, and five drafts that wait for your click. Let's hire your Sales Bot. In this exercise you'll set it up and approve its first work. Add an Outreach queue tab to your lead list. Write your compliant footer once: your name, your business, a postal address, and an opt-out line. Check your domain's SPF, DKIM and DMARC. Create the Bot with a written job and a clear stopping point: drafted, never sent. Share only the lead list with the Bot's own account, and add an Ask first rule for every send. Then run it once. It should produce five drafts and stop. Review each like an editor: click the sources, and mark it approved, edit, or rejected, with a note. Teach the Bot your edits. Then send the approved drafts yourself, one at a time, from your own email. So: could this Bot reach a prospect without you? Pause here and hire it.
:::

## Warm-up

:::checkpoint
Q: Which email does CAN-SPAM cover?
- [ ] Only marketing email sent to consumers
- [x] Commercial email, including business-to-business
- [ ] Only email sent to more than 5,000 people a day
Why: The FTC's guide says the law makes no exception for business-to-business email. The 5,000-a-day line is Google and Yahoo's bulk-sender threshold, a different rule.
:::

## Steps

:::figure
id: start
kind: compare
track: sales
eyebrow: Exercise 2 · 40 minutes
title: Where you start, and what you'll have in 40 minutes
alt: You start with a 25-row lead list and outreach you have not written. You finish with an Outreach queue tab, a compliant footer, SPF, DKIM and DMARC confirmed, a Sales Bot with a written job and an Ask first rule, and five reviewed drafts, with only the approved ones sent by you.
before:
  label: Where you start
  title: A list, no outreach
  items:
    - Your 25-row Lead list from Exercise 1
    - A business email on your own domain
after:
  label: What you'll have
  title: A draft-and-approve outreach system
  items:
    - An Outreach queue tab and a compliant footer
    - SPF, DKIM and DMARC confirmed, or fixed before sending
    - A Sales Bot that drafts and never sends
    - Five reviewed drafts, the approved ones sent by you
source: Exercise 2
:::

1. **Add the Outreach queue.** In your Lead list file, add a tab called `Outreach queue` with these columns:

```text
Business name | Contact email | Source of email | Draft subject | Draft body | Status (Drafted/Approved/Edit/Rejected) | My notes | Date
```

2. **Write your footer.** US law says a sales email must show who you are, a postal address and a way to opt out. Write it once and reuse it:

```text
[Your name], [Business name]
[Valid postal address: street, PO box or registered private mailbox]
Not interested? Reply "no thanks" and I won't email again.
```

3. **Check your email setup.** SPF, DKIM and DMARC are three settings that prove an email really comes from you. Ask Claude or ChatGPT: "My business email is on [Google Workspace / Microsoft 365 / other] with the domain [yourdomain.com]. Walk me through checking whether SPF, DKIM and DMARC are set up, step by step, in plain language." Write Yes or No for each in a note. If any is No, fix it before you send anything.

4. **Create the Bot.** In Grok Bot, click **+** and name the Bot "Sales Bot". No Grok Bot? Use a Claude Project or a ChatGPT Dot with the same text. Paste the job description from Lesson 2. Make sure it includes:
   - Its one job and where it reads leads from
   - The limit of five rows a day and the lowest Score to use
   - "Check the Do not contact tab before drafting"
   - Your footer, your voice notes, and "Never send. Never use LinkedIn."

5. **Limit what it can do.** Share only the Lead list file with the Bot's own Google account. In Grok Bot, go to **Settings → General → Auto-review**. Add an **Ask first** rule for sending any email or message.

6. **Run it once.** Ask the Bot: "Do today's run now."

   You should see five drafts in the Outreach queue, and nothing sent.

7. **Review like an editor.** For each draft, open the source of the email address and of the personal detail. Mark it Approved, Edit or Rejected with a short note. Edit at least one draft yourself.

8. **Teach it.** Tell the Bot: "Read my notes and edits in the Outreach queue and remember what I changed for future drafts."

9. **Send the approved ones yourself.** Use your own email, one at a time. Change Status in the Lead list to "Contacted".

:::figure
id: route
kind: flow
track: sales
eyebrow: Exercise 2 · route map
title: Your 40 minutes, step by step
alt: Three minutes for the Outreach queue tab and footer, eight to check SPF, DKIM and DMARC, seven to create the Bot and paste its job, four to lock it down with its own account and an Ask first rule, three to run it once, ten to review and teach it, and five to send the approved drafts yourself.
steps:
  - title: Queue tab and footer
    text: 8 columns, name, address, opt-out
    time: 3 min
  - title: Check domain basics
    text: SPF, DKIM, DMARC, Yes or No
    time: 8 min
    who: you
  - title: Create the Bot
    text: Job, limits, Do not contact, "Never send"
    time: 7 min
  - title: Lock it down
    text: Own account, Ask first on any send
    time: 4 min
    who: you
  - title: Run it once
    text: Five drafts, then it stops
    time: 3 min
  - title: Review and teach
    text: A status and note each, edit at least one
    time: 10 min
    who: you
  - title: Send approved ones
    text: From your own email, one at a time
    time: 5 min
    who: you
source: Exercise 2, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **A draft has a detail you cannot find.** Reject it. Tell the Bot to link the source for every detail.
- **The Bot drafted more than five.** Paste the limit again as the first line of its job.
- **You have no email on your own domain.** Stop before step 9. Build and review the drafts, and send once the email is set up.

## Done when

- [ ] Your Bot has a written job description with a clear stopping point (drafted, never sent)
- [ ] An Ask first rule (or equivalent) blocks any send without your approval
- [ ] SPF, DKIM and DMARC are each confirmed Yes, or you have a fix in progress and have not sent yet
- [ ] Five drafts are reviewed, each with a status and note, all with the postal address and opt-out line
- [ ] You sent only the approved drafts, from your own email

:::example
title: See an example result
Here is the first Sales Bot run for the sample business, Rolling Ledger, using the 25-row lead list from Exercise 1.

:::video
id: sales-ex2-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-sales/sales-ex2-reveal.mp4
captions: /learn/video/ai-sales/sales-ex2-reveal.vtt
poster: /learn/video/ai-sales/sales-ex2-reveal.jpg
transcript: For Rolling Ledger, five drafts became four sends, and the Bot sent none of them. Here's the example. The domain check found one gap: DKIM wasn't turned on in Google Workspace. The founder turned it on and added a DMARC record at p equals none before sending anything. SPF was already fine. The Bot took the five top leads with a score of four or five, confirmed each email on the truck's own website, and drafted five first emails under a hundred and twenty words. Three were approved as written. One was edited: the question was too big, so it became a single yes or no. And one was rejected, because it quoted a menu item from an old review site. The founder sent the four approved drafts by hand, and those leads now say contacted. Her edits went back to the Bot: never cite review sites for personal details.
:::

:::figure
id: result
kind: bars
track: sales
eyebrow: Example result · Rolling Ledger
title: First run, five drafts, four sent by hand
alt: Rolling Ledger's first Sales Bot run produced five drafts. Three were approved as written, one was edited so its question became a single yes or no, and one was rejected for quoting a menu item from an old review site. The founder sent four by hand. The Bot sent none. Before sending, DKIM was turned on and a DMARC record was added at p=none.
unit: drafts
items:
  - label: Approved as written
    value: 3
    tone: ok
  - label: Edited, then approved
    value: 1
    note: Question cut to a single yes or no
    tone: ok
  - label: Rejected
    value: 1
    note: Detail came from an old review site
    tone: bad
  - label: Sent by the Bot
    value: 0
    key: true
takeaway: "Domain check first: SPF was set, DKIM was off and turned on, DMARC added at p=none."
source: Exercise 2, example result
note: Example numbers
:::

| Lead | Personal detail (source) | Decision | Note |
|---|---|---|---|
| Curbside Crepes, Austin | New second truck on their site, Oct 2026 | Approved | |
| Pit Stop BBQ, Denver | Hiring a line cook (their careers page) | Approved | |
| Mango Mobile, Austin | Catering menu added (their site) | Approved | |
| Wok on Wheels, Denver | Hiring a cashier (their site) | Edit | Question too big; now a single yes or no |
| The Rolling Pierogi, Denver | Menu item from an old review site | Rejected | Personal details only from their own site |

```text
FOOTER (every draft)
[Founder's name], Rolling Ledger, PO Box 4410, Austin, TX 78765
Not interested? Reply 'no thanks' and I won't email again.

DOMAIN CHECK (rollingledger.com, Google Workspace)
SPF: Yes   DKIM: was off -> turned on   DMARC: added, p=none
Sent: 4 approved drafts, by hand from the founder's own inbox, one at a time.
Lead list Status: Contacted (4). Note to the Bot: never cite review sites for personal details.
```

A patio builder might point the Bot at builders and pool firms, never at homeowners who did not ask to hear from them.
:::

:::coached
**For 1-on-1 coaching clients.** Build a two-touch sequence on your real list.

1. Add a second draft type: a short follow-up the Bot prepares 4 business days after a first email with no reply.
2. Run the Bot for five days and track: drafts produced, approved without edits, edited, rejected.
3. Write down the three edits you made most often and add them to the Bot's job description.

**Bring to your session:** your Outreach queue, the approval stats, and the updated job description.

**Your coach will:**
- Review five drafts for tone, specificity and compliance
- Check your Bot's permissions and approval rules for gaps
- Help you decide when (and whether) to raise daily volume
:::
