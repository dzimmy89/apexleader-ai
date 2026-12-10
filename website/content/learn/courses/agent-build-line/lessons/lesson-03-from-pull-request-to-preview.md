---
module: 1
lesson_number: 3
course: agent-build-line
template: v3
checked: 2026-12
teaches_words: true
needs: github-for-founders/2, agent-build-line/2
pairs: build-product-and-site/5, cursor/4
---

# Lesson 3: From Pull Request to Preview

:::video
id: bl-l3-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l3-overview.mp4
captions: /learn/video/agent-build-line/bl-l3-overview.vtt
poster: /learn/video/agent-build-line/bl-l3-overview.jpg
transcript: Reading code isn't how a founder should review an agent's work. Clicking through it is. In this lesson you'll wire up the line that makes that possible. The agent opens a pull request on GitHub through the GitHub MCP server. Vercel builds a private preview of that exact change and posts the link on the pull request. You open the link on your phone, click through the new checkout, and merge only if it works. The agent can do everything up to the merge button, and nothing past it.
:::

:::key-concept
A **preview** is a private, working copy of your site built from one pull request. It has its own web address. Vercel is a host that makes one for every pull request. The **GitHub MCP server** is a connection that lets your AI builder open pull requests and read review comments. Put them together and you get a build line. The AI ships a change as a pull request. Vercel turns it into a link. You review the link, not the code. **The AI can open a pull request. Only you approve it.**
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 3 of 6
title: From reading the change to clicking the preview
alt: The portal has sign-in, a database and a Stripe webhook, server code whose only real test is running it. The lesson moves the site to Vercel for a preview per pull request, sets sandbox keys on previews and live keys on production, connects the GitHub MCP server with a one-repository token, takes away the merge button, and lets the agent read failed build logs.
start:
  title: Reading the change
  text: Server code can't be judged by eye.
steps:
  - title: A preview per PR
    text: Sandbox keys only
  - title: GitHub MCP
    text: One repository
  - title: No merge button
    text: A deny rule, a branch rule
end:
  big: Click to review
  text: The agent ships to a preview. You ship to live.
source: The Agent Build Line, Lesson 3
:::

## What you'll be able to do

- Move a site to Vercel and get a preview for every pull request
- Keep practice keys on previews and live keys on the live site
- Connect GitHub to Claude Code with a token limited to one project
- Block the AI from approving its own work
- Let the AI read why a preview failed to build

## Before you start

You need:

- Your project on GitHub, and one pull request under your belt (GitHub course, Lesson 2)
- The portal from Lessons 1 and 2, with its dev and sandbox keys
- A free Vercel account
- About an hour

## Why this matters

In Build the Product and the Site you reviewed pull requests by reading the change. That worked for plain pages.

The portal has sign-in, a database and payments. The only real test of a checkout is to click it.

Vercel builds a working preview of every pull request, so you can click before anything goes live.

## Step 1: Get previews on Vercel

1. Sign in to Vercel with GitHub.
2. Choose **Add New Project** and pick your project.
3. Grant Vercel access to **only this one project**.

You should see your site build and get a web address.

From now on:

- Every change approved into `main` goes to your live site. Vercel calls it **Production**.
- Every pull request gets its own **Preview** address. Vercel posts the link as a comment on the pull request.

## Step 2: Set keys for each environment

This is the part to get right. In the Vercel project's environment variables, set each value twice: once for Preview and once for Production.

| Variable | Preview | Production |
|---|---|---|
| Supabase URL and key | `rolling-ledger-dev` | `rolling-ledger` (live) |
| Stripe secret key | Sandbox key | Live key |
| Stripe webhook secret | Sandbox webhook | Live webhook |

You should see two values for each setting, one marked Preview and one marked Production.

Now a preview can never charge a real card or read a real customer, however broken the change is. You set these values yourself in the Vercel dashboard.

:::figure
id: envs
kind: table
eyebrow: Keys per environment
title: Preview gets sandbox keys, production gets live
alt: In Vercel's environment variables, each key is set separately for Preview and Production. Previews use the rolling-ledger-dev Supabase project, the Stripe sandbox key and the sandbox webhook. Production uses the live rolling-ledger project, the live Stripe key and the live webhook. You set these yourself, so a preview can never charge a real card or read a real customer.
columns: Variable | Preview | Production
rows:
  - Supabase | rolling-ledger-dev | rolling-ledger, live
  - Stripe secret key | Sandbox | Live
  - Stripe webhook | Sandbox | Live
takeaway: Never put live keys in Preview, not even to test one thing.
source: Lesson 3, Keys per environment
:::

:::figure
id: line
kind: flow
eyebrow: The build line
title: From a branch to live, with your click last
alt: The agent writes a change on a branch and opens a pull request through the GitHub MCP server. Vercel builds a private preview with sandbox keys and posts the link on the pull request. You click through it on your phone, testing checkout with a sandbox card. Then you merge, and Vercel deploys main to production.
steps:
  - title: Change on a branch
    icon: git-branch
    who: agent
  - title: Pull request
    text: Via GitHub MCP
    icon: git-pull-request
    who: agent
  - title: Preview, sandbox keys
    icon: monitor
    who: tool
  - title: You click through it
    text: On your phone
    icon: smartphone
    who: you
  - title: You merge, it goes live
    icon: git-merge
    who: you
source: Lesson 3, Previews on Vercel
:::

## Step 3: Connect GitHub with a narrow token

GitHub runs the connection at `https://api.githubcopilot.com/mcp/`. You connect with a **fine-grained personal access token**. A token is a key you can limit to one project.

1. On GitHub, open Settings, then Developer settings, then Fine-grained tokens. Generate a new token.
2. Under Repository access, choose **Only select repositories** and pick `rolling-ledger-site`.
3. Set Contents, Pull requests and Issues to **Read and write**. Set Actions and Commit statuses to **Read**. Nothing else.
4. Set an expiry. 90 days is fine. Save the token in your password manager.

:::figure
id: token
kind: checklist
eyebrow: Connect the GitHub MCP server
title: A fine-grained token, limited to one repo
alt: Create a fine-grained personal access token limited to only the rolling-ledger-site repository. Give Contents, Pull requests and Issues read and write. Give Actions and Commit statuses read only. Grant nothing else. Set an expiry such as 90 days and keep the token in your password manager.
items:
  - status: pass
    title: Only select repositories
    text: rolling-ledger-site
  - status: pass
    title: Contents, Pull requests, Issues
    text: Read and write
  - status: pass
    title: Actions, Commit statuses
    text: Read
  - status: no
    title: Everything else
  - status: check
    title: An expiry, 90 days
    text: Saved in your password manager
source: Lesson 3, GitHub MCP server
:::

5. Run this in your computer's command line, not inside Claude Code, with the token saved as `GITHUB_PAT`:

```bash
claude mcp add-json github '{"type":"http","url":"https://api.githubcopilot.com/mcp/","headers":{"Authorization":"Bearer '"$GITHUB_PAT"'"}}'
```

You should see `github` in the list when you type `/mcp` in Claude Code.

This step is the fiddliest in the course. It is a fair thing to ask a coach or a developer friend to sit with you for.

For an AI that should only read, add `readonly` to the end of the address.

## Step 4: Take away the merge button

To merge is to approve a pull request into the live site. A token that can write pull requests can usually merge them too. So block merging in Claude Code itself.

1. Ask Claude Code to put this in your project's `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": ["mcp__github__merge_pull_request"]
  }
}
```

2. Save the file to GitHub.
3. On GitHub, turn on a branch rule for `main` that requires a pull request.

You should see the AI refused if it ever tries to merge. Test it: ask it to merge a pull request and watch it fail.

Add the same rule to your `mistakes` house skill, so other builders know it too.

:::figure
id: deny
kind: annotated
eyebrow: Take away the merge button
title: A deny rule is a lock, not a request
alt: A token that can write pull requests can usually merge them, so block merging in Claude Code's project settings. The deny list names the GitHub MCP merge tool, so the agent is refused if it tries. Commit the file so it applies every session. Add the rule to your mistakes skill for other agents, and require pull requests for main with a GitHub branch rule.
lang: json
code: |
  { "permissions": { [1]
      "deny": ["mcp__github__merge_pull_request"] [2]
  } }
notes:
  - title: .claude/settings.json
    text: Committed, so it applies every session.
  - title: The merge tool, denied
    text: Refused even if a prompt asks.
takeaway: Also turn on a branch rule so main only changes through a pull request.
source: Lesson 3, Take away the merge button
:::

:::video
id: bl-l3-pr-to-preview
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l3-pr-to-preview.mp4
captions: /learn/video/agent-build-line/bl-l3-pr-to-preview.vtt
poster: /learn/video/agent-build-line/bl-l3-pr-to-preview.jpg
transcript: Here's one change going down the line. We ask Claude Code to add a "next payment date" line to the Rolling Ledger portal and open a pull request. It creates the branch, pushes and opens the pull request through the GitHub MCP server. A minute later Vercel's bot comments a preview link. We open it on a phone, sign in as a test owner and see the new line. Then we ask the agent to merge, and it's refused. We merge it ourselves.
:::

## Step 5: Let the AI read a failed build

Sometimes Vercel cannot build the preview. You can paste the error into the chat. Or you can let the AI read it:

```bash
claude mcp add --transport http vercel https://mcp.vercel.com
```

Sign in through `/mcp`. Then ask:

```text
The preview for my latest pull request failed. Read the build logs and
fix it on the same branch.
```

You should see a new preview link on the pull request once the fix lands.

One caution. This connection has the same access as your Vercel account. Keep approval on. Changing environment variables stays your job.

:::figure
id: can
kind: compare
eyebrow: Who does what
title: What the agent can and can't do
alt: The agent can create branches, open and update pull requests, read review comments and test results, and read Vercel build logs to fix a failed preview on the same branch. Only you merge to main, set live keys in the Vercel dashboard and change domains. Turn on deployment protection so only your team sees previews.
before:
  label: Only you
  title: Live, keys and domains
  items:
    - Merge to main
    - Set live keys
    - Change domains
after:
  label: The agent
  title: Branches and previews
  items:
    - Branches and pull requests
    - Read reviews and test results
    - Read build logs, fix on the branch
source: Lesson 3, What the agent can and can't do
:::

## If it goes wrong

- **No preview link appears on the pull request.** Vercel is not linked to this project. Check Step 1.
- **The preview shows real customer data.** Preview is using live keys. Fix the Preview values in Step 2 now.
- **GitHub does not show in `/mcp`.** The token was not set when you ran the command. Set it and run the command again.
- **The AI merged a pull request.** The deny rule is missing or misspelled. Check `.claude/settings.json` and the branch rule.

:::warning
A preview link is hard to guess, but it is still on the internet. Vercel can protect previews so only people signed in to your Vercel team see them. Turn that on in the project's deployment protection settings. Never put live keys in the Preview environment "just to test one thing". That is how a preview charges a real card.
:::

:::try-it
Open your last three pull requests on GitHub. For each one, ask: could I have reviewed this by clicking a link instead of reading the change? If the answer is yes for two of them, the build line will save you time every week.
:::

:::checkpoint
Q: Your agent opened a pull request that changes the checkout. How do you review it?
- [ ] Read every line of the change
- [x] Open the preview link Vercel posted, and test the checkout with a sandbox card
- [ ] Merge it and check the live site
Why: The preview is a working copy of that exact change, with sandbox keys, so you can test the real thing without risking live payments.
:::

:::checkpoint
Q: Your GitHub token can write pull requests. How do you stop the agent from merging them?
- [ ] Ask it nicely in the prompt
- [ ] Give it no token at all
- [x] Deny the merge tool in `.claude/settings.json`, and require pull requests for `main` on GitHub
Why: A prompt is a request; a deny rule is a lock. The branch rule makes sure every change to live goes through a pull request.
:::

:::takeaways
- Vercel builds a private preview of every pull request and posts the link on it.
- Previews use dev and sandbox keys. Production uses live keys, set by you.
- A one-project token lets the AI open and update pull requests.
- Deny the merge tool and protect `main`. The AI ships to a preview. You ship to live.
:::

## Go deeper

- [GitHub MCP server](https://github.com/github/github-mcp-server) - setup for each agent, toolsets and read-only mode
- [Vercel preview deployments](https://vercel.com/docs/deployments/environments) - Preview and Production environments
- [Vercel MCP](https://vercel.com/docs/mcp/vercel-mcp) - connecting an agent to your Vercel projects
- [Claude Code permissions](https://code.claude.com/docs/en/settings#permission-settings) - allow and deny rules for tools
