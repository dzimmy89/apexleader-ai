---
module: 1
lesson_number: 2
course: codex
template: v2
---

# Exercise 2: Run Three Cloud Tasks Before Lunch

:::key-concept
You'll put your tools project on GitHub, publish a Codex Cloud environment with tight network settings, send three tasks at once, and turn the good results into pull requests you merge. At the end you'll have an improved tool and a routine for delegating work that runs while you're away.
:::

**Time:** 35 minutes · **You'll need:** Your tools project from Exercise 1, a GitHub account, a ChatGPT plan that includes Codex · **Builds on:** Lesson 2

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with the tools project on your computer and every task running while you watch. You finish with a private GitHub repository Codex can reach alone, a published cloud environment with no secrets and minimal network access, three tasks that ran in parallel and were each reviewed, and at least two pull requests you merged, so the calculator now rejects bad input.
before:
  label: Where you start
  title: Tasks run while you watch
  items:
    - The tools project from Exercise 1
    - Nothing on GitHub yet
after:
  label: What you'll have
  title: Work that runs while you're away
  items:
    - A private repo, access to it only
    - A cloud environment, no secrets
    - Three parallel tasks, reviewed
    - Two or more PRs merged by you
source: Exercise 2
:::

## Warm-up

:::checkpoint
Q: Your environment setup offers full internet access. The tasks are small edits to an HTML calculator. What should you choose?
- [ ] Full internet access, so nothing can fail
- [x] No access, or the narrowest preset that lets setup work
- [ ] Whatever the default is, since cloud tasks are isolated anyway
Why: The calculator needs nothing from the internet. Narrow access reduces what an agent can reach, or be misled by, while it works.
:::

## Steps

1. **Put the project on GitHub.** In Codex (local), send:

```text
Publish this project to a new private GitHub repository called
rolling-ledger-tools. Before pushing, check every file for passwords,
keys or client data and show me the file list. Wait for my OK.
```

Log in to GitHub yourself when asked.

2. **Limit GitHub access.** When ChatGPT asks to connect GitHub, grant access to `rolling-ledger-tools` only (and your site repo if you did the GitHub course).

3. **Create the environment.** In ChatGPT on the web or desktop, choose **Work in**, then **Cloud**, then **Select environment**, and create one for `rolling-ledger-tools`. Review what Codex found and tested.

4. **Set network access.** Under Networks, keep internet access off, or choose the narrowest preset if setup needs to install anything. Add no secrets. Set access to "Only me". Publish and wait for "Environment published."

5. **Send three tasks at once.** Start three separate cloud tasks:

```text
Task 1: In quote-calculator.html, add input checks: no negative numbers,
transactions must be whole numbers, show a friendly message for bad input.
List files changed.
```

```text
Task 2: Write tests/quote-cases.md with 10 test cases from pricing-rules.md
(inputs and expected fee), then check the calculator against each one and
report any mismatches. Don't change the calculator.
```

```text
Task 3: Improve accessibility of quote-calculator.html: labels tied to
inputs, visible focus outlines, readable contrast. Don't change any
wording or the pricing logic. List files changed.
```

6. **Do something else for ten minutes.** That's the point. Check back from your phone if you like.

7. **Review each result.** For each task, read the summary and changed files. For Task 2, read the mismatch report. If something is wrong, reply in the task with a specific follow-up.

8. **Open pull requests.** For each good result, open a pull request. On GitHub, review and merge them one at a time. If two touch the same file and conflict, ask Codex in the second task to update its branch.

9. **Pull the changes locally.** In Codex (local), ask: "Pull the latest changes from GitHub and open the calculator in the in-app browser." Test one bad input yourself.

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 35 minutes, step by step
alt: Publish the project to a private GitHub repo after a check for secrets, and limit GitHub access to it. Create and publish the cloud environment with internet off and no secrets. Send three tasks at once for input checks, test cases and accessibility. Do something else for ten minutes. Review each result, open pull requests and merge them one at a time, then pull locally and test a bad input.
steps:
  - title: Private repo, one-repo access
    time: 5 min
    who: you
  - title: Environment, internet off
    text: No secrets, Only me
    time: 6 min
  - title: Three tasks at once
    time: 4 min
  - title: Ten minutes elsewhere
    time: 10 min
    who: you
  - title: Review, PR, merge
    text: One at a time
    time: 7 min
    who: you
  - title: Pull and test
    time: 3 min
source: Exercise 2, steps 1 to 9
note: Times are estimates
:::

## Done when

- [ ] The tools project is in a private GitHub repo that Codex can access, and no other repos are exposed unnecessarily
- [ ] A published cloud environment with no secrets and minimal network access
- [ ] Three cloud tasks ran in parallel, each reviewed
- [ ] At least two pull requests merged by you, and the calculator rejects bad input

:::coached
**For 1-on-1 coaching clients.** Build your cloud task playbook.

1. Write five task templates for recurring work on your real projects (content update, bug fix, accessibility pass, tests, cleanup), each with Rules and Done when lines.
2. Run two of them as cloud tasks against a real repository and record time to result and number of follow-ups.
3. List every secret any of your environments might ever need, and mark each "never", "test key only" or "read-only key".

**Bring to your session:** the five templates, the two task results, and your secrets list.

**Your coach will:**
- Tighten your templates so tasks come back right first time more often
- Review your environment network and secrets settings
- Agree a rule for which work stays local and supervised
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: Rolling Ledger's three cloud tasks, and what came back
alt: Task 1 added input checks to the quote calculator, so negative numbers and fractional transactions show a friendly message, and its pull request was merged. Task 2 wrote ten test cases from the pricing rules and reported mismatches without changing the calculator. Task 3 tied labels to inputs and added focus outlines and readable contrast without changing wording, and was merged.
columns: Task | What came back | Your call
rows:
  - 1. Input checks | Friendly message for bad input | Merged
  - 2. Ten test cases | A mismatch report, no edits | Read, then follow up
  - 3. Accessibility | Labels, focus outlines, contrast | Merged
source: Exercise 2, Rolling Ledger example
:::

