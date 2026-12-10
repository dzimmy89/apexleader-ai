---
module: 1
lesson_number: 4
course: cursor
template: v3
---

# Exercise 4: Delegate From Your Phone, Review With Bugbot

:::key-concept
At the end you can hand off a change from your phone and merge it safely later. A cloud agent does the work. Bugbot, Grok Build's automatic reviewer, checks it. You do a two-minute review of your own before anything goes live.
:::

**Time:** 30 minutes · **You'll need:** your site project on GitHub (see the GitHub for Non-Developers course), Grok Build on Premium or higher for cloud agents and Bugbot, a phone or browser · **Builds on:** Lesson 4

## Warm-up

:::checkpoint
Q: A cloud agent needs to test your contact form, which sends email through a service. What should it get?
- [ ] Your main email service API key, pasted into the task
- [ ] Your email login, so it can check the inbox
- [x] Nothing that sends real email; ask it to test with the form disabled or a test key you add as a dashboard secret
Why: Cloud agents run commands freely inside their machine, so keep live sending keys away from them. Anything that leaves the business needs a human click.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 30 minutes
title: Where you start, and what you'll have in 30 minutes
alt: You start with a site project that may not be on GitHub yet and no reviewer but you. You finish with Grok Build connected to one repository only, Bugbot on with your BUGBOT.md rules merged, a pull request opened by a cloud agent you started from your phone, each Bugbot comment handled before you merged, and a low spend limit set.
before:
  label: Where you start
  title: Work waits for your desk
  items:
    - Your site project
    - You are the only reviewer
after:
  label: What you'll have
  title: Delegate, review, merge, from anywhere
  items:
    - Grok Build on one repo only
    - Bugbot with your rules
    - A cloud-agent PR, reviewed and merged
    - A low spend limit
source: Exercise 4
:::

1. **Put your project on GitHub.** If it is not there yet, ask the agent: "Publish this project to a new public GitHub repository called rolling-ledger-site using the gh tool. Show me the file list before the first push." Sign in to GitHub yourself in the browser when asked.

2. **Connect GitHub with the least access.** In the Grok Build dashboard, connect GitHub and choose only `rolling-ledger-site`.

3. **Turn on Bugbot.** In the dashboard, open **Bugbot** under Automations. Enable it for this project.

4. **Add review rules.** On a branch, ask the agent to create `.cursor/BUGBOT.md`:

```text
Create .cursor/BUGBOT.md with these review rules:
- Flag any new third-party script, tracker, font or external request
- Flag any file that looks like it contains a key, password, token or email list
- Flag pricing text outside content/pricing.md
- Flag any form that posts data anywhere new
- Flag http links and images over 250 KB or missing alt text
Commit it, push, and open a pull request. Don't merge.
```

   Merge that pull request yourself after a quick look.

5. **Send a task from your phone.** Open cursor.com/agents or the iPhone app. Choose the project and send:

```text
Add a "Testimonials" section after "How it works" with these three
placeholder quotes, clearly marked as placeholders:
"PLACEHOLDER: Saved me five hours a month." - Food truck owner, Austin
"PLACEHOLDER: Finally ready for tax time." - Truck owner, Denver
"PLACEHOLDER: Worth every penny." - Taco truck owner, Tampa
Follow AGENTS.md. Screenshot at 375px and 1280px. Open a pull request with
a summary and screenshots. Don't merge.
```

   If asked to set a spend limit, set a low one.

6. **Let Bugbot review.** When the pull request opens, wait for Bugbot's comments. None after a few minutes? Comment `bugbot run`.

   You should see comments on the pull request. Read each one. For a real problem, comment `@cursor` with what to fix. Or let Autofix make a fix on a new branch, and review that too.

7. **Teach it one thing.** Comment on the pull request: `@cursor remember testimonials must be from real, consenting customers before launch`.

8. **Do your review, then merge.** Check four things: the summary, the files changed, the screenshots and the checks. Merge only when you are happy. Then add a task for yourself: replace the placeholder quotes with real ones, with permission, before launch.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 30 minutes, step by step
alt: Push the project to GitHub. Connect Grok Build to that one repository and turn on Bugbot. Add .cursor/BUGBOT.md through a pull request you merge. Send a cloud agent the placeholder Testimonials task from your phone and set a low spend limit. Let Bugbot review and handle each comment, teach it one rule with @cursor remember, then do your two-minute review and merge.
steps:
  - title: Push to GitHub
    text: You log in to gh
    time: 4 min
    who: you
  - title: One repo, Bugbot on
    time: 3 min
    who: you
  - title: BUGBOT.md via a PR
    text: You merge it
    time: 5 min
  - title: Cloud agent from your phone
    text: Placeholder testimonials
    time: 7 min
  - title: Bugbot review, teach it
    text: '@cursor remember ...'
    time: 6 min
  - title: Two-minute review, merge
    time: 5 min
    who: you
source: Exercise 4, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **`@cursor` gets no answer.** Grok Build's own guide still lists that name on GitHub. Its announcement says `@Build`. Try that one.
- **Bugbot never comments.** Check it is enabled for this project in the dashboard. Then comment `bugbot run`.
- **The cloud agent needs a password or key to test.** Do not paste it in chat. Skip that test, or add the key in the dashboard's secrets.

## Done when

- [ ] Grok Build has GitHub access to this one repository only
- [ ] Bugbot is enabled and `.cursor/BUGBOT.md` is merged on `main`
- [ ] A cloud agent started from your phone or browser opened a pull request
- [ ] Bugbot reviewed it, and you handled each comment before you merged
- [ ] Your spend limit is set

:::figure
id: result
kind: funnel
eyebrow: Finished example
title: Rolling Ledger's testimonials change, from phone to main
alt: The finished loop for Rolling Ledger. From a phone, a cloud agent adds a placeholder Testimonials section and opens a pull request with screenshots. Bugbot reviews it against BUGBOT.md and comments. You handle each comment, with any Autofix on a new branch, then do a two-minute review and merge to main, with a reminder to swap in real, consenting customer quotes before launch.
sources:
  - label: Your phone
    icon: smartphone
stages:
  - n: "1"
    label: Cloud agent opens a PR
    note: Placeholder quotes, screenshots at 375 and 1280
  - n: "2"
    label: Bugbot reviews
    note: Against .cursor/BUGBOT.md
  - n: "3"
    label: You handle each comment
    note: Autofix on a new branch, if used
  - n: "4"
    label: Two-minute review, merge
    note: Real, consenting quotes before launch
source: Exercise 4, Rolling Ledger example
:::

A patio builder could send "add the Oak Street job to the gallery" from the truck, then review and merge that evening.

:::coached
**For 1-on-1 coaching clients.** Make the loop part of your week.

1. Pick three real backlog items and send each to a cloud agent from your phone over a day, noting time to pull request and how much rework each needed.
2. Review Bugbot's comments across those pull requests: which were useful, which were noise, and which rule would reduce the noise.
3. Decide your Autofix mode and your monthly spend limit, in writing.

**Bring to your session:** the three pull requests, your Bugbot notes, and your Autofix and spend decisions.

**Your coach will:**
- Review the pull requests and Bugbot findings with you
- Help tune BUGBOT.md to cut noise without missing real issues
- Check that no cloud agent has access to live keys, payments or customer data
:::
