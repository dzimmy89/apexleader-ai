---
module: 1
lesson_number: 5
course: agent-build-line
template: v3
---

# Exercise 5: Measure Before You Keep It

:::key-concept
At the end you know from your own numbers whether two cost-saving tools earn their place. You run one real job three times from the same start: plain, with Graphify, and with Graphify plus Headroom. You compare usage and quality, then decide.
:::

**Time:** 60 minutes · **You'll need:** Claude Code, Python 3.10 or later, `uv`, your project · **Builds on:** Lesson 5

:::video
id: bl-ex5-setup
kind: exercise-setup
status: paused
src: /learn/video/agent-build-line/bl-ex5-setup.mp4
captions: /learn/video/agent-build-line/bl-ex5-setup.vtt
poster: /learn/video/agent-build-line/bl-ex5-setup.jpg
transcript: In this exercise you'll test two tools on your own project instead of trusting their numbers. Pick one job you do often. Run it plain and note the usage. Build a Graphify map and run it again. Wrap Claude Code with Headroom and run it a third time. Compare the usage and the results, then decide what stays.
:::

## Warm-up

:::checkpoint
Q: What makes this a fair test?
- [ ] Running a different job each time
- [x] The same job, from the same starting point, with the quality of each result checked
- [ ] Running each one at a different time of day
Why: Only the tool should change between runs. And a cheaper result that's worse isn't a saving.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 60 minutes
title: Where you start, and what you'll have in 60 minutes
alt: You start with an often-repeated job and no measured baseline. You finish with one job run three ways from the same starting point, notes with usage for each run and a quality check, a dated keep or drop decision for Graphify and Headroom, and the test branches deleted.
before:
  label: Where you start
  title: Vendor claims, no baseline
  items:
    - One job you do often
    - Claude Code and Python
after:
  label: What you'll have
  title: Your own numbers
  items:
    - Three runs, same start
    - Usage and quality noted
    - Keep or drop, dated
    - Test branches deleted
source: Exercise 5
:::

1. **Pick the job.** Choose something you do often, like "add a field to the receipts form and update its tests". Write it in `notes/token-test.md`.

2. **Run 1: plain.** Make a branch called `token-plain` from `main`. Type `/usage` and note it. Run the job in a new Claude Code session. Note `/usage` again.

3. **Install Graphify.** Graphify makes a map of your project so the agent opens fewer files. Run `pip install graphifyy && graphify install`, or `pipx install graphifyy`. Back on `main`, run `/graphify .` and open `GRAPH_REPORT.md`. Add `graphify-out/` to `.gitignore`.

4. **Run 2: with Graphify.** Make a branch called `token-graph` from `main`. Start a new session. Add to your request: "Use the graph in graphify-out to find your way around before opening files." Note the usage.

5. **Install Headroom.** Headroom trims long output before the agent reads it. Run `uv tool install --python 3.13 "headroom-ai[all]"`, then `headroom doctor`.

6. **Run 3: both.** Make a branch called `token-both` from `main`. Start with `headroom wrap claude`. Run the same request as run 2. Note the usage and what `headroom savings` shows.

   You should now have three usage numbers for the same job.

7. **Compare quality.** Do all three branches pass the tests? Is one clearly worse? Note it.

8. **Decide.** Keep a tool only if it saved a fifth or more and did not make the result worse. Write your decision and the date.

9. **Clean up.** Delete the three test branches. If you are dropping Headroom, run `headroom unwrap claude`.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: One job, three runs
alt: Pick a job you do often. Run it plain on a token-plain branch, noting usage before and after. Install Graphify, build the graph and run the job again on token-graph. Install Headroom and run it a third time with both on token-both. Compare quality across all three, decide keep or drop for each tool, and delete the test branches.
steps:
  - title: Run 1, plain
    text: token-plain
    time: 12 min
    who: agent
  - title: Run 2, Graphify
    text: token-graph
    time: 18 min
    who: agent
  - title: Run 3, plus Headroom
    text: token-both
    time: 15 min
    who: agent
  - title: Compare quality
    time: 8 min
    who: you
  - title: Decide, clean up
    time: 7 min
    who: you
source: Exercise 5, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The runs are not comparable.** Each one must start from `main` in a new session with the same request. Redo the one that did not.
- **`pip` or `uv` is not found.** Ask Claude Code: "Install Python and uv on this computer and show me each command first."
- **The savings are small.** That is a fair result on a small project. Drop the tool and test again when the project grows.

## Done when

- [ ] One job ran three ways from the same starting point
- [ ] `notes/token-test.md` has the usage for each run and a note on quality
- [ ] You've written a keep or drop decision for each tool, with the date
- [ ] Test branches are deleted

:::example
title: See an example result

On the Rolling Ledger portal (about 40 files), the plain run used the most. With Graphify, the agent opened six files instead of fifteen and used about a third less. Headroom added a smaller saving on top, mostly from test output. All three branches passed the tests. The founder kept Graphify with the commit hook, kept Headroom for long test and build runs only, and set a reminder to repeat the test in three months.

:::video
id: bl-ex5-reveal
kind: exercise-reveal
status: paused
src: /learn/video/agent-build-line/bl-ex5-reveal.mp4
captions: /learn/video/agent-build-line/bl-ex5-reveal.vtt
poster: /learn/video/agent-build-line/bl-ex5-reveal.jpg
transcript: Here are the Rolling Ledger numbers. Graphify cut file reading from fifteen files to six and saved about a third. Headroom saved a bit more on test output. Same quality on all three. The founder kept both, with notes on when each helps, and a date to test again.
:::

:::figure
id: result
kind: table
eyebrow: What the founder decided
title: Rolling Ledger's token test, about 40 files
alt: On the Rolling Ledger portal of about 40 files, the plain run used the most. With Graphify the agent opened six files instead of fifteen and used about a third less. Headroom added a smaller saving on top, mostly from test output. All three passed the tests. The founder kept Graphify with the commit hook and Headroom only for long test and build runs, and will retest in three months.
columns: Run | Result | Kept?
rows:
  - Plain | Most usage, 15 files opened | Baseline
  - Graphify | 6 files, about a third less | yes
  - Plus Headroom | A bit less, mostly test output | maybe
takeaway: All three passed the tests. Retest in three months as the project grows.
source: Exercise 5, Rolling Ledger example
:::

A patio builder with a ten-page site may find neither tool is worth it yet. That is a good answer too.
:::

:::coached
**For 1-on-1 coaching clients.** Find your biggest token costs.

1. List the five jobs that use the most of your plans each week.
2. Run the plain baseline on the biggest one.
3. Pick which tool to test first, based on whether it reads more code or more output.

**Bring to your session:** `notes/token-test.md`.

**Your coach will:**
- Check your test was fair
- Help you read the numbers
- Suggest other ways to cut usage on your heaviest jobs
:::
