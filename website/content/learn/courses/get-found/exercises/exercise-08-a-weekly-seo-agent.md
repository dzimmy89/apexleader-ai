---
module: 1
lesson_number: 8
course: get-found
template: v3
---

# Exercise 8: Schedule Your Monday SEO Brief

:::key-concept
At the end you get a short search report every Monday. One always-on AI helper reads your search numbers but cannot change anything. It ends each report with three actions that wait for your OK.
:::

**Time:** 35 minutes · **You'll need:** an always-on agent from Always-On Agents or AI Marketing (Marketing Bot, Dots or Claude Code), Search Console, your marketing sheet with the Refresh Log · **Builds on:** Lesson 8

:::video
id: gf-ex8-setup
kind: exercise-setup
status: paused
src: /learn/video/get-found/gf-ex8-setup.mp4
captions: /learn/video/get-found/gf-ex8-setup.vtt
poster: /learn/video/get-found/gf-ex8-setup.jpg
transcript: In this exercise you'll hire your SEO watcher. Pick the one agent you already run. Add its own login to Search Console as a Restricted user. Paste the job description from Lesson 8 and adjust the brief to your three most important numbers. Run it once by hand and check every number against Search Console yourself. Then schedule it for Monday mornings, with approval on for anything that changes your site.
:::

:::figure
id: start
kind: checklist
track: marketing
eyebrow: Exercise 8 · 35 minutes · where you start
title: The agent card, waiting to be filled in
alt: Six fields to fill on the agent card. Its own login, Restricted access in Search Console, a job description, a brief headline with your three numbers, approval gates on, and a Monday 7:00 schedule.
items:
  - title: Its own login
    text: Never your Google account
  - title: Search Console access
    text: Added as a Restricted user
  - title: Job description
    text: From Lesson 8, pasted in
  - title: Brief headline
    text: The three numbers you chose
  - title: Approval gates
    text: On for send, publish and any change
  - title: Schedule
    text: Mondays at 7:00, your time
source: Exercise 8
:::

## Warm-up

:::checkpoint
Q: Your SEO agent's brief suggests changing a page title. What should happen next?
- [ ] The agent changes it, since it's a small fix
- [x] You decide; if you approve, the change goes through a pull request you review
- [ ] Nothing, agents shouldn't suggest changes
Why: The agent watches and suggests. Every change to your site comes back through you, as an approval and a pull request.
:::

## Steps

1. **Pick the helper.** Choose one from the table in Lesson 8. Write down why.

2. **Give it its own login.** The helper should use its own Google account, not yours.

3. **Add it to Search Console.** Open **Settings → Users and permissions**. Click **Add user**, enter the helper's email and choose **Restricted**. Restricted means it can look but not change.

   You should see the helper in the user list as Restricted.

4. **Write the job.** Paste the job description from Lesson 8 into the helper. Put your three chosen numbers in the headline.

5. **Set the gates.** Turn on approval for sending, publishing and any change. If you use Claude Code, check it can open pull requests but cannot merge.

6. **Run it once by hand.** Ask the helper for this week's brief now.

   You should see a short report with three numbers and three suggested actions.

7. **Check the numbers.** Open Search Console yourself. Compare the headline numbers with what the helper wrote. If one is wrong, tell it what it misread and run it again.

8. **Schedule it.** Set it for Monday at 7:00 your time.

9. **Approve one action.** Pick one suggestion from the first brief and see it through: a pull request reviewed and merged, or a job added to your content calendar.

:::figure
id: route
kind: flow
track: marketing
eyebrow: Exercise 8 · route map
title: Your 35 minutes, step by step
alt: Three minutes to pick the agent, five to give it its own login and add it to Search Console as Restricted, five to write the job, four to set the gates, eight to run it once by hand and check the numbers yourself, two to schedule it and eight to approve one action and see it through.
steps:
  - title: Pick the agent
    text: One, with a reason written down
    time: 3 min
    who: you
  - title: Own login, Restricted access
    text: Search Console, Users and permissions
    time: 5 min
  - title: Write the job
    text: Your three numbers on top
    time: 5 min
  - title: Set the gates
    text: Pull requests yes, merging no
    time: 4 min
  - title: Run it once, check it
    text: Compare its numbers with Search Console
    time: 8 min
    who: you
  - title: Schedule it
    text: Monday 7:00
    time: 2 min
  - title: Approve one action
    text: See it through to a merge or a calendar task
    time: 8 min
    who: you
source: Exercise 8, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The numbers do not match.** The usual cause is the wrong date range. Tell the helper "last 7 days, compared with the 7 days before".
- **The helper wants edit access.** Say no. Restricted is enough to write a report.
- **The brief is too long.** Tell it: "Three numbers, three movers, three actions. One screen."

## Done when

- [ ] The agent has its own login, added to Search Console as a Restricted user
- [ ] Its job description and brief format are saved
- [ ] One hand-run brief exists and its numbers match Search Console
- [ ] The job is scheduled for Monday mornings
- [ ] One approved action is done

:::example
title: See an example result

Rolling Ledger added an SEO section to its existing Marketing Bot's Monday routine. The Bot's own Google account was added to Search Console as Restricted. The first hand-run brief got clicks right but reported impressions for 28 days instead of 7; one correction fixed it. The brief now opens with clicks, AI-feature impressions and pages not indexed, the three numbers the founder cares about. The first approved action added "Can food truck owners write off commissary fees?" to the question bank.

:::video
id: gf-ex8-reveal
kind: exercise-reveal
status: paused
src: /learn/video/get-found/gf-ex8-reveal.mp4
captions: /learn/video/get-found/gf-ex8-reveal.vtt
poster: /learn/video/get-found/gf-ex8-reveal.jpg
transcript: Here's the Rolling Ledger setup. The Marketing Bot has its own login as a Restricted user. The first hand run read 28 days of impressions instead of 7, so we corrected it and ran it again. Now the brief opens with clicks, AI-feature impressions and pages not indexed. It's scheduled for 7 every Monday, and the first approved action is already in the question bank.
:::

:::figure
id: result
kind: table
track: marketing
eyebrow: Example result · Rolling Ledger
title: The Marketing Bot after setup
alt: Rolling Ledger added SEO to its Marketing Bot's Monday routine at 7:00, with the Bot's own Google account as a Restricted Search Console user. The first hand run reported 28 days instead of 7, fixed with one correction. The brief opens with clicks, AI-feature impressions and pages not indexed. The first approved action added a commissary fees question to the question bank.
columns: Field | Rolling Ledger's Marketing Bot
rows:
  - Schedule | Mondays 7:00, inside its existing marketing routine
  - Access | Its own Google account, Restricted in Search Console
  - Brief headline | Clicks, AI-feature impressions, pages not indexed
  - Approvals | On for send, publish and any change
  - First hand run | Impressions for 28 days, not 7. One correction fixed it
  - First approved action | '"Can food truck owners write off commissary fees?" added to the question bank'
action: Always check the first brief against Search Console yourself. Agents misread date ranges.
source: Exercise 8, example result
:::

A patio builder's three numbers might be clicks, calls from the Google listing and quote requests.
:::

:::coached
**For 1-on-1 coaching clients.** Tune the brief to your business.

1. Run the brief for three weeks and note which parts you actually acted on.
2. Add one business number to the headline, such as trial sign-ups from organic search.
3. Draft rules for when the agent should message you mid-week, such as a key page dropping out of the index.

**Bring to your session:** three briefs, your notes on what you used, and your mid-week alert rules.

**Your coach will:**
- Cut the parts of the brief you don't use
- Check the agent's access and gates
- Help you link search numbers to revenue
:::
