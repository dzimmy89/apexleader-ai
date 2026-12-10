---
module: 1
lesson_number: 4
course: t3-code
template: v3
---

# Exercise 4: Friday Usage Report

:::key-concept
At the end your phone works as a remote for T3 Code over a private link. You start and approve one small job from it. You also write your first weekly usage report, with a keep, upgrade or drop decision for each AI plan you pay for.
:::

**Time:** 35 minutes · **You'll need:** T3 Code from the earlier exercises, a phone with the T3 Code app (or a second computer with a browser), about a week of work in T3 Code, your plan prices · **Builds on:** Lesson 4

:::video
id: t3-ex4-setup
kind: exercise-setup
status: paused
src: /learn/video/t3-code/t3-ex4-setup.mp4
captions: /learn/video/t3-code/t3-ex4-setup.vtt
poster: /learn/video/t3-code/t3-ex4-setup.jpg
transcript: In this exercise you'll make your phone a remote and read the meter. Pair your phone over your home network or Tailscale, then queue one small Rolling Ledger job from it and approve the diff on the phone. Then open the Usage page, set the range to seven days, and fill in the Friday report: one row per plan, with price, tokens, limit hits, API-equivalent value and a decision.
:::

## Warm-up

:::checkpoint
Q: A friend asks for your T3 Code pairing link so they can see how it works. What do you do?
- [ ] Send it, since it only shows the screen
- [x] Don't share it. Anyone with the link can run commands in your projects
- [ ] Send it, then change your Claude password
Why: The pairing link is a credential for your host computer. Treat it like a password and show your friend on your own device instead.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a week of agent work in T3 Code, approvals that wait for your desk, and plan decisions made by guess. You finish with your phone paired privately and listed in Settings, Connections, a pull request approved or opened from the phone, a usage report with one row and one decision per plan you pay for, and a weekly Friday reminder.
before:
  label: Where you start
  title: Desk-bound, guessing
  items:
    - A week of work in T3 Code
    - Your plan prices
after:
  label: What you'll have
  title: A remote and a Friday report
  items:
    - Phone paired privately
    - A PR approved from the phone
    - A decision for every plan
    - A weekly reminder
source: Exercise 4
:::

1. **Install the app.** Get T3 Code on your phone from the App Store or Google Play. Or use a browser on a second computer.

2. **Pair privately.** Put both devices on the same network. On your main computer, run `npx t3@latest pair`, or use **Settings → Connections**. If you use Tailscale, run `npx t3@latest pair --tailscale`. Scan the QR code or open the link. Do not send the link to yourself through a chat app.

3. **Check the connection.** Open **Settings → Connections** on the main computer.

   You should see your phone in the list. Take a screenshot.

4. **Start a job from the phone.** In a new worktree thread with Supervised mode on, send a small job. For Rolling Ledger: "Add the line 'Monthly bookkeeping for independent food truck owners' under the footer logo. Only edit index.html."

5. **Approve from the phone.** When the diff is ready, read it on the phone. Approve it, or comment and send it back. Then open the pull request from the phone.

6. **Open the Usage page.** Set the range to the last 7 days and group by provider. Switch between tokens and cost.

7. **Fill the report.** Create `notes/usage-report-<date>.md` with one row for each plan you pay for:

```text
| Plan | Price (date checked) | Tokens this week | Limit hits | API-equivalent | Decision |
|------|----------------------|------------------|------------|----------------|----------|
```

   Count limit hits from memory and from each provider's own usage screen. Use T3 Code's numbers for tokens and API-equivalent value. They cover only work run through T3 Code.

8. **Decide.** Apply the three rules from Lesson 4. Upgrade after more than two limit hits. Drop a plan that is under a third used two weeks running. Otherwise keep. Write one decision per plan with one sentence of why.

9. **Set a reminder.** Add a Friday reminder that repeats each week.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 35 minutes, step by step
alt: Install the T3 Code app and pair it privately on the same network or Tailscale, then confirm the phone appears in Settings, Connections. Start a small footer job from the phone in Supervised mode and approve its diff there. Open the Usage page for 7 days by provider. Fill the report with one row per plan, decide each with the three rules, and set a Friday reminder.
steps:
  - title: Install and pair privately
    text: Never send the link by chat
    time: 6 min
    who: you
  - title: Check Connections
    text: Screenshot
    time: 2 min
  - title: Job and approval by phone
    text: Supervised, read the diff
    time: 8 min
    who: you
  - title: Usage, 7 days, by provider
    time: 4 min
  - title: Fill the report, decide
    text: Three rules
    time: 12 min
    who: you
  - title: Friday reminder
    time: 3 min
    who: you
source: Exercise 4, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The phone will not pair.** Check both devices are on the same Wi-Fi. A guest network often blocks this.
- **Someone asks for your pairing link.** Do not share it. The link gives control of your agents.
- **You have less than a week of data.** Fill the report with what you have and mark it "partial week".

## Done when

- [ ] A screenshot shows your phone in Settings → Connections
- [ ] A pull request was approved or opened from the phone
- [ ] `notes/usage-report-<date>.md` has one row for every plan you pay for
- [ ] Every row has a decision and one sentence of why
- [ ] A weekly Friday reminder exists

:::example
title: See an example result

For a week of Rolling Ledger work, the founder paired their iPhone over Tailscale, approved the footer change from the phone, and filled the report. Claude Pro hit its limit twice and showed about four times its price in API-equivalent value, so keep. ChatGPT Plus hit its limit three times, and the founder waited half a day for a reset, so upgrade to Pro at $100 next month if it happens again. Grok Build Plus at $8 had almost no jobs on the routing card, so drop it. These are example numbers, and your report will differ.

:::video
id: t3-ex4-reveal
kind: exercise-reveal
status: paused
src: /learn/video/t3-code/t3-ex4-reveal.mp4
captions: /learn/video/t3-code/t3-ex4-reveal.vtt
poster: /learn/video/t3-code/t3-ex4-reveal.jpg
transcript: Here's an example report for Rolling Ledger. The phone is paired over Tailscale and listed under Connections, and the footer change was approved from the phone. In the report, Claude Pro hit its limit twice and gave about four times its price in value, so keep. ChatGPT Plus hit its limit three times, so upgrade next month if it happens again. Cursor Plus had almost no jobs, so drop it. Ten minutes, one decision per plan.
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Rolling Ledger's first Friday report
alt: For a week of Rolling Ledger work, Claude Pro hit its limit twice and showed about four times its price in API-equivalent value, so keep. ChatGPT Plus hit its limit three times and cost half a day waiting for a reset, so upgrade to Pro at 100 dollars if it happens again. Grok Build Plus at 8 dollars had almost no jobs on the routing card, so drop it.
columns: Plan | Week | Decision
rows:
  - Claude Pro, $20 | 2 hits, about 4x value | Keep
  - ChatGPT Plus, $20 | 3 hits, half a day lost | Upgrade if it repeats
  - Grok Build Plus, $8 | Almost no jobs | Drop
note: Example numbers. Your report will differ.
source: Exercise 4, Rolling Ledger example
:::

A patio builder could approve a small wording fix from the job site and read the usage report on Friday afternoon.
:::

:::coached
**For 1-on-1 coaching clients.** Run two weeks of reports.

1. Fill the report two Fridays in a row on your real business.
2. Add each provider's own usage screen as a screenshot beside T3 Code's numbers.
3. Write the plan change you'd make, with the new monthly total.

**Bring to your session:** both reports, the screenshots, and your proposed plan change.

**Your coach will:**
- Check the report against your budget tier from The One-Person Company Lesson 2
- Review your remote-access setup for safety
- Agree the plan change with you, or a third week of data first
:::
