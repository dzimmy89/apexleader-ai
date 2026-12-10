---
module: 1
lesson_number: 3
course: github-for-founders
template: v3
---

# Exercise 3: Publish Your Site and Add a Robot Reviewer

:::key-concept
At the end your site is live at a web address and updates each time you approve a change. An automatic check also tests every pull request for broken links, and nothing can be approved until it passes.
:::

**Time:** 35 minutes · **You'll need:** Your public site project and `protect-main` ruleset from Exercise 2 · **Builds on:** Lesson 3

:::figure
id: start
kind: compare
eyebrow: Exercise 3 · 35 minutes
title: Where you start, and what you'll have in 35 minutes
alt: You start with a public site repo protected by a ruleset but not yet live, and only your own eyes reviewing. You finish with the site live on a github.io address that updates on every merge, a link-check workflow on every pull request, a required check, and proof that a pull request with a broken link was blocked.
before:
  label: Where you start
  title: Protected, not live
  items:
    - The site repo and protect-main
    - Only you reviewing
after:
  label: What you'll have
  title: Live, with a robot reviewer
  items:
    - A github.io address that updates on merge
    - A link check on every PR
    - A broken link blocked
source: Exercise 3
:::

## Warm-up

:::checkpoint
Q: Which of these is a good fit for GitHub Pages?
- [ ] An online store that takes card payments
- [x] A landing page and a help center for your service
- [ ] A client portal with logins and a database
Why: Pages hosts static sites, and GitHub's usage limits say it isn't meant to run e-commerce or software as a service. Marketing pages and docs are a normal use.
:::

## Steps

1. **Turn on Pages.** GitHub Pages puts simple sites online for free. In your site project, open **Settings**, then **Pages**. Under Build and deployment, choose **Deploy from a branch**. Select `main` and `/ (root)`. Save.

2. **Find your address.** Wait a minute or two and refresh the Pages settings. Copy the live address. It looks like `yourname.github.io/rolling-ledger-site`.

   You should see your page when you open it on your phone.

3. **Watch it publish.** Click the **Actions** tab. Open the run called "pages build and deployment" and look at the steps. This runs every time you merge.

4. **Add the link check.** On the Code tab, click **Add file**, then **Create new file**. Name it `.github/workflows/check-links.yml` and paste:

```text
name: Check links
on:
  pull_request:
  workflow_dispatch:
jobs:
  links:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Check links in HTML files
        uses: lycheeverse/lychee-action@v2
        with:
          args: --no-progress './**/*.html'
          fail: true
```

5. **Send it for review.** Save it on a new branch called `add-link-check` and open a pull request. In the description, write one line on what each `uses:` line does. Checkout copies the project. Lychee is a widely used link checker.

6. **Merge it and run it.** Open the **Actions** tab, choose **Check links** and click **Run workflow**.

   You should see a green tick when it ends.

7. **Make it required.** Open **Settings**, then **Rules**, then **Rulesets**, then `protect-main`. Tick **Require status checks to pass**, add the `links` check and save.

8. **Test with a broken link.** Make a branch called `test-broken-link`. Edit `index.html` and add:

```text
<p><a href="https://example.com/this-page-does-not-exist-12345">Our old pricing</a></p>
```

9. **Watch it fail.** Open a pull request and wait for the check.

   You should see a red cross and a blocked merge button. Open the failed run and find the line that names the broken link.

10. **Clean up.** Close the pull request without merging. Delete the branch.

11. **Optional: your own address.** If you own a web address, add it under Settings, Pages, Custom domain. Follow GitHub's instructions at the company you bought it from. Tick **Enforce HTTPS** when it appears.

:::figure
id: route
kind: flow
eyebrow: Exercise 3 · route map
title: Your 35 minutes, step by step
alt: Turn on Pages from main, find your live URL and open it on your phone, then watch the deploy run in the Actions tab. Add the link-check workflow through a pull request with a line on each uses step, merge it and run it on main. Make the check required in protect-main, then test it with a broken link that should be blocked, and close that pull request.
steps:
  - title: Pages on, find the URL
    text: Open it on your phone
    time: 5 min
    who: you
  - title: Watch the deploy
    text: Actions tab
    time: 3 min
  - title: Link check via a PR
    text: Explain each uses line
    time: 9 min
    who: you
  - title: Merge, run on main
    time: 4 min
  - title: Make it required
    time: 4 min
    who: you
  - title: Test a broken link
    text: Blocked, then close
    time: 10 min
    who: you
source: Exercise 3, steps 1 to 8
note: Times are estimates
:::

## If you get stuck

- **The address shows a "not found" page.** Wait five minutes. The first publish is slow. Then check the file is named `index.html`.
- **The `links` check is not in the list.** It only appears after the check has run once. Do step 6 first.
- **The check passes with the broken link.** Make sure you edited the file on the branch and opened a pull request from it.

## Done when

- [ ] Your site is live on a github.io address (or your own address) and updates when you merge
- [ ] A link check runs on every pull request
- [ ] `protect-main` requires the check, and a pull request with a broken link was blocked
- [ ] You can say what each `uses:` line in the check does

:::coached
**For 1-on-1 coaching clients.** Build the checks your real site needs.

1. List the three ways your live site could embarrass you (broken booking link, huge images, missing contact info) and ask an AI builder to write one workflow check for each, delivered as separate pull requests.
2. Review each workflow with the high-risk checklist: trigger, every `uses:` publisher, any secrets, any step that sends data outside GitHub.
3. If a check needs a key (for example to ping your team chat), create a dedicated, limited key and store it as an Actions secret.

**Bring to your session:** the three workflow pull requests and any questions about third-party actions.

**Your coach will:**
- Review the workflows for risky triggers, unknown publishers and secret exposure
- Help you decide which checks should block merging
- Confirm your Pages use fits GitHub's rules for Pages, or plan a move to a dedicated host
:::

:::figure
id: result
kind: checklist
eyebrow: What step 7 shows
title: The broken-link pull request, blocked
alt: In step 7 a test pull request adds a link to a page that doesn't exist. Pages is untouched because nothing merged. The links check runs and goes red. The failed run names the broken example.com link. The merge button is blocked by the required check. You close the pull request and delete the branch.
items:
  - status: fail
    title: links check is red
    text: The run names the broken example.com link
  - status: no
    title: Merge button blocked
    text: Required by protect-main
  - status: pass
    title: The live site is untouched
  - status: pass
    title: PR closed, branch deleted
source: Exercise 3, step 7
:::

A patio builder gets the same safety net: no broken "Request a quote" link can go live.
