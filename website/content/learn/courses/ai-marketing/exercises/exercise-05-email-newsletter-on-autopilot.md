---
module: 1
lesson_number: 5
course: ai-marketing
template: v3
---

# Exercise 5: Launch a Newsletter Your Agent Drafts and You Send

:::key-concept
At the end you have a newsletter set up with the legal basics, a short welcome series and a template for each issue. An AI helper has drafted issue one. A test copy is in your inbox, and it goes out only when you click.
:::

**Time:** 35 minutes · **You'll need:** a newsletter tool (beehiiv, Kit, Mailchimp, Buttondown or similar), your Marketing project, your Marketing Bot or another AI helper from Exercise 3 · **Builds on:** Lesson 5

:::video
id: mkt-ex5-setup
kind: exercise-setup
status: paused
src: /learn/video/ai-marketing/mkt-ex5-setup.mp4
captions: /learn/video/ai-marketing/mkt-ex5-setup.vtt
poster: /learn/video/ai-marketing/mkt-ex5-setup.jpg
transcript: One tool, three welcome emails, and a first issue that lands in your inbox only. Let's launch your newsletter. In this exercise you'll set it up so the agent drafts and you send. Create your publication, and turn on double opt-in. Add your postal address, and confirm the unsubscribe link. Write a one-line signup promise: what readers get, and how often. Ask Claude for a three-email welcome sequence, edit each one, and set it running. That copy is approved once, so it can run on its own. Save the issue template and your voice rules. Give the agent a writer seat that can't send or see subscribers. Then run the draft job once, and review the test like a reader: on your phone, every link, out loud. Schedule it yourself, and make the job weekly. So: is there any path for unapproved words to reach your list? Pause here and set it up.
:::

## Warm-up

:::checkpoint
Q: A subscriber clicks unsubscribe on Monday. Your newsletter tool processes opt-outs automatically, but your agent also keeps a separate "VIP" list in a spreadsheet. What does CAN-SPAM require?
- [ ] Remove them from the main list only; the VIP sheet is separate
- [x] Honor the opt-out everywhere you send marketing email, within 10 business days
- [ ] Ask them to confirm before removing them
Why: The FTC guide says opt-outs must be honored within 10 business days and you can't require anything beyond the request. A side list doesn't get an exemption.
:::

## Steps

:::figure
id: start
kind: compare
track: marketing
eyebrow: Exercise 5 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with no list or a list you never write to. You finish with a newsletter tool set up legally, a signup promise, a three-email welcome sequence running on its own, an agent with a draft-only seat, and issue one tested and scheduled by you.
before:
  label: Where you start
  title: A list you never write to
  items:
    - No signup promise
    - Every issue a blank page
after:
  label: What you'll have
  title: A newsletter the agent drafts
  items:
    - Double opt-in, an address and unsubscribe in place
    - A three-email welcome sequence, approved once
    - An agent seat that can't send or see subscribers
    - Issue one tested and scheduled by you
source: Exercise 5
:::

1. **Set up the tool.** Create your newsletter. Turn on double opt-in, which makes each new reader confirm by email. Add your mailing address to the footer. A PO box works. Check the unsubscribe link shows on every email.

2. **Write the signup promise.** One line that says what readers get and how often. For example: "One short email every Friday: a money tip for food truck owners."

3. **Write the welcome series.** Ask Claude:

   ```text
   Using my brand voice and offer, draft a 3-email welcome sequence for new
   subscribers: email 1 (immediately) thanks them and delivers one useful tip,
   email 2 (day 3) tells my founder story in 150 words, email 3 (day 7) shares
   our best answer page and a soft offer. Under 200 words each. No hype words.
   ```

   Edit each email. Then set the series to send on its own in your tool.

4. **Save the issue template.** Add the template from Lesson 5 to your `Marketing` project, with your voice rules. Write the opening paragraph of issue one yourself.

5. **Give the helper a draft-only seat.** Invite its email as a writer or contributor. That role cannot send and cannot see your readers.

6. **Run the draft job once.** Ask the helper:

   ```text
   Draft this week's newsletter now using the issue template, my opening
   paragraph, and this week's published calendar rows. Create it as a draft in
   [tool] and send a test to me only. Then list every fact and link I should check,
   plus 2 alternative subject lines. Do not schedule or send to the list.
   ```

   You should see a draft in your newsletter tool and a test email in your inbox.

7. **Review like a reader.** Open the test on your phone. Tap every link. Read it out loud. Fix what is off. Schedule it yourself, or leave it as a draft.

8. **Make it weekly.** Ask the helper to save the job as a skill and add a Thursday routine.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 5 · route map
title: Your 35 minutes, step by step
alt: Five minutes to set up the tool, two for the signup promise, eight for the welcome sequence, three to save the template, four to give the agent a draft-only seat, five to run the draft job once, and eight to review it on your phone, schedule it yourself and make it weekly.
steps:
  - title: Set up the tool
    text: Double opt-in, address, unsubscribe
    time: 5 min
  - title: Signup promise
    text: What they get, how often
    time: 2 min
    who: you
  - title: Welcome sequence
    text: Days 0, 3 and 7, approved once
    time: 8 min
  - title: Save the template
    text: Write issue one's opening yourself
    time: 3 min
  - title: Draft-only seat
    text: Can't send, can't see subscribers
    time: 4 min
  - title: Run the draft job once
    text: A test to you only
    time: 5 min
  - title: Review, schedule, make it weekly
    text: On your phone, every link
    time: 8 min
    who: you
source: Exercise 5, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The helper can send.** Its role is too high. Change it to writer or contributor.
- **No test email arrives.** Check your spam folder. Then send a test from the tool yourself.
- **You have no readers yet.** Launch anyway with five customers who said yes. Add the signup line to your site and your invoices.

## Done when

- [ ] Double opt-in, a postal address and a working unsubscribe link are set
- [ ] A three-email welcome sequence you edited is live
- [ ] Issue one exists as a draft and a test email reached you
- [ ] The agent's seat can create drafts but cannot send or view the subscriber list

:::example
title: See an example result
Here is the newsletter setup for the sample business, Rolling Ledger, after the first draft run.

:::video
id: mkt-ex5-reveal
kind: exercise-reveal
status: paused
src: /learn/video/ai-marketing/mkt-ex5-reveal.mp4
captions: /learn/video/ai-marketing/mkt-ex5-reveal.vtt
poster: /learn/video/ai-marketing/mkt-ex5-reveal.jpg
transcript: For Rolling Ledger, the newsletter is live, and the agent has never sent a thing. Here's the example. The tool is beehiiv, with double opt-in on, a PO box in the footer, and the unsubscribe link checked. The signup promise: one short email every Friday, a money tip for food truck owners, and nothing salesy. The welcome sequence has three emails: a tip on day zero, the founder story on day three, and the best answer page on day seven. The founder edited all three, then turned the sequence on. Issue one's draft came from that week's three LinkedIn posts and the new answer page. The test email reached the founder only. She clicked seven links and found one broken, the answer page address, and fixed it. She checked two facts, then scheduled the issue herself for Friday at seven. The agent's writer seat can't send, and can't see the list.
:::

:::figure
id: result
kind: timeline
track: marketing
eyebrow: Example result · Rolling Ledger
title: What a new subscriber gets, and what the founder checks
alt: A new Rolling Ledger subscriber gets a thank-you with a fuel receipt tip right away, the founder's story on day 3, and the best answer page with a soft offer on day 7. Issue one went as a test to the founder only. She checked 7 links, fixed 1, and scheduled it herself for Friday at 7 AM.
items:
  - when: Right away
    title: Welcome 1, a tip
    text: Photograph fuel receipts the day you pay. 170 words
  - when: Day 3
    title: Welcome 2, the story
    text: 9 years, 40 trucks, why she started. 150 words
  - when: Day 7
    title: Welcome 3, the best answer page
    text: Plus a soft offer. 180 words
  - when: Every Friday, 7 AM
    title: The newsletter
    text: Issue one, 7 links checked, 1 fixed, scheduled by her
    you: true
takeaway: The agent can't send or see the subscriber list. The welcome emails run alone because she approved them once.
source: Exercise 5, example result
note: Example setup
:::

**Tool:** beehiiv. Double opt-in on, a PO box in the footer, unsubscribe link confirmed on a test.

**Signup promise:** "One short email every Friday: a money tip for food truck owners and nothing salesy."

| Welcome email | When | What it does | Words |
|---|---|---|---|
| 1 | Right away | Thanks them, one tip: photograph fuel receipts the day you pay | 170 |
| 2 | Day 3 | The founder's story: 9 years, 40 trucks, why she started | 150 |
| 3 | Day 7 | The best answer page, plus a soft offer | 180 |

```text
ISSUE ONE (draft by the agent, test to the founder only)
Subject: The receipt that costs trucks the most
Alternatives: "Fuel, commissary and the shoebox" / "One habit for a calmer April"
Opening: written by the founder
Main idea: from this week's answer page, with link
Quick wins: from Monday, Wednesday and Friday's LinkedIn posts
Check list from the agent: 7 links, 2 facts (the IRS mileage page date, the app price)
Founder's review: 1 broken link (answer page address) fixed; both facts confirmed;
scheduled by the founder, Friday 7:00 AM
Agent seat: Contributor (can create drafts; cannot send or view subscribers)
Routine: Thursdays 2:00 PM, newsletter section added to the Monday brief
```

A patio builder might send one email a month, not one a week: a seasonal care tip and one finished job.
:::

:::coached
**For 1-on-1 coaching clients.** Build the newsletter into your sales engine:

1. Add a lead magnet (a checklist or template from one of your answer pages) to your signup form, drafted with Claude and checked by you.
2. Add a fourth welcome email that invites a reply or a short call, and route replies to your sales inbox.
3. Send two issues, then pull the numbers: signups, clicks, replies, unsubscribes.

**Bring to your session:** your lead magnet, the welcome sequence, both issues and their numbers.

**Your coach will:**
- Rewrite your best and worst subject lines with you and explain the difference
- Check your signup promise against what you actually send
- Help you pick the one change to test next month
:::
