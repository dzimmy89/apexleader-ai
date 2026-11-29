---
module: 1
lesson_number: 1
course: agent-build-line
template: v2
---

# Lesson 1: Give Your Agent a Database

:::video
id: bl-l1-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l1-overview.mp4
captions: /learn/video/agent-build-line/bl-l1-overview.vtt
poster: /learn/video/agent-build-line/bl-l1-overview.jpg
transcript: Your site so far is pages. The moment customers log in, upload something or see their own numbers, you need a database. Supabase gives you one, with sign-in and file storage, and its MCP server lets your coding agent create tables, write queries and read the docs for you. That's a lot of power to hand an agent, so this lesson is as much about the fence as the tool. You'll connect the agent to a separate development project, scope it to that one project, start it read-only, and only then let it build the first table for the Rolling Ledger client portal.
:::

:::key-concept
**Supabase** is a hosted Postgres database with sign-in, file storage and an API built in. Its **MCP server** lets an agent work with it directly: list tables, run SQL, create migrations, read logs and search the Supabase docs. The rule for the whole course starts here: **agents build on a copy, never on the real thing.** Connect the agent to a development project, never production, scope it to that one project, and switch it to read-only whenever it only needs to look.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 1 of 6
title: From a plain page to a portal with a database the agent can't break
alt: Rolling Ledger's plain HTML site can sell bookkeeping but can't deliver it, because a client portal needs sign-in, storage and tables. The lesson creates separate dev and live Supabase projects, connects the agent to dev only through a scoped, read-only MCP connection, has it design a receipts table as a migration with row-level security, and keeps the risky features switched off.
start:
  title: A plain page
  text: No sign-in, no storage, no tables.
steps:
  - title: Dev and live
    text: Two Supabase projects
  - title: A scoped connection
    text: One project, read-only first
  - title: Tables with RLS
    text: As reviewed migrations
end:
  big: A portal
  text: Built by the agent on dev, promoted to live by you.
source: The Agent Build Line, Lesson 1
:::

## What you'll be able to do

- Explain what a database adds to a site, and when you need one
- Create a separate Supabase project for development
- Connect Claude Code to the Supabase MCP server, scoped to one project and read-only at first
- Have the agent design a table, write it as a migration and add row-level security
- Know which Supabase features to leave switched off for agents

## Why this matters

The Rolling Ledger site is plain HTML. That's enough to sell bookkeeping. It isn't enough to *deliver* it: the founder wants a client portal where each truck owner signs in, uploads a photo of a fuel receipt, and sees this month's numbers. That needs sign-in, storage and a table of receipts, with each owner able to see only their own.

Ten years ago that was a developer's month. With Supabase and an agent it's an afternoon. The risk moves, though. A developer who makes a mistake breaks a test database. An agent wired to your production database can delete a customer's records in one confident step. So the setup in this lesson matters more than the speed.

## Two projects: dev and live

Make two Supabase projects from the start:

| Project | Who touches it | What's in it |
|---|---|---|
| `rolling-ledger-dev` | Your agents | Made-up trucks and receipts, wiped whenever you like |
| `rolling-ledger` (live) | Only you, through reviewed migrations | Real customers |

Changes move from dev to live as **migrations**: small SQL files saved in your GitHub repo, reviewed in a pull request like any other change. Supabase's branching feature, on paid plans, gives you a preview database per branch and does the same job; two projects is the free, simple version.

:::figure
id: devlive
kind: flow
eyebrow: Two projects, dev and live
title: The agent builds on dev, you promote to live
alt: The agent connects only to rolling-ledger-dev, which holds made-up trucks and receipts. Its changes are saved as migration files in your GitHub repo and reviewed in a pull request. You apply the reviewed migration to the live rolling-ledger project, which holds real customers and has no agent connection at all.
steps:
  - title: Agent on dev
    text: Made-up trucks and receipts
    icon: bot
    who: agent
  - title: Migration file
    text: In supabase/migrations
    icon: file-code
    who: agent
  - title: Pull request review
    icon: git-pull-request
    who: you
  - title: Live database
    text: No agent connection
    icon: database
    who: you
source: Lesson 1, Two projects
:::

## Connect the MCP server

Supabase runs a hosted MCP server at `https://mcp.supabase.com/mcp`. You sign in through your browser, so there's no key to paste. Before you add it, read Supabase's MCP security page once; it's short and it says the same thing as this lesson: don't connect to production, and keep a human approving each call.

The address takes options. Use two of them from day one:

- `project_ref=<your dev project's id>` limits the agent to one project. Without it, the agent can see every project in your account, including live.
- `read_only=true` lets the agent query and inspect, but not change anything.

In a terminal, in your project folder:

```bash
claude mcp add --transport http supabase-dev \
  "https://mcp.supabase.com/mcp?project_ref=abcd1234&read_only=true"
```

Then start Claude Code, type `/mcp`, choose `supabase-dev` and sign in. Pick the organization that holds your dev project. You'll find the project id in the dev project's settings; it's the string in its web address.

A third option, `features=database,docs`, hides the tools you don't need yet, like edge functions and storage settings. Fewer tools means a smaller menu for the agent to choose from and less to go wrong.

:::figure
id: address
kind: annotated
eyebrow: Connect the MCP server
title: The address options that do the safety work
alt: The Supabase MCP address takes options. project_ref limits the agent to your one dev project, so it can't see live. read_only=true lets it query and inspect but not change anything, until you're ready. And features=database,docs hides tools you don't need yet, like edge functions and storage settings, so there's less to go wrong. You sign in through the browser, with no key to paste.
lang: text
code: |
  https://mcp.supabase.com/mcp
    ?project_ref=abcd1234 [1]
    &read_only=true [2]
    &features=database,docs [3]
notes:
  - title: project_ref
    text: One project. Without it, every project, including live.
  - title: read_only
    text: Removed for dev only, when it must write.
  - title: features
    text: A smaller menu, less to go wrong.
source: Lesson 1, Supabase MCP docs
:::

:::video
id: bl-l1-connect
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l1-connect.mp4
captions: /learn/video/agent-build-line/bl-l1-connect.vtt
poster: /learn/video/agent-build-line/bl-l1-connect.jpg
transcript: Here's the connection, start to finish. We copy the dev project's id from its settings, add the Supabase server with that id and read only set to true, and sign in from the browser. Then we ask Claude Code which projects it can see. It lists one: rolling ledger dev. We ask it to create a table, and it says it can't, because the connection is read only. That's the fence working.
:::

## Build the first table

When you're ready for the agent to make changes, remove `read_only=true` from the dev connection only, and keep `project_ref`. Then ask for the table the way you'd brief a contractor:

```text
Design a receipts table for the Rolling Ledger client portal.
Each receipt belongs to one truck owner. Store the date, amount, category
(fuel, commissary, supplies, other), a note, and the path to the photo.
Add row-level security so an owner can read and add only their own receipts.
Write it as a migration file in supabase/migrations, apply it to the dev
project, then add ten made-up receipts for two test owners.
Show me the SQL before you apply anything.
```

Three things in that request do the safety work:

- **Row-level security (RLS).** It's the database rule that keeps one owner from seeing another's receipts. Supabase warns you when a table has none; never ship a table without it.
- **A migration file.** The change is saved in your repo, so you can review it and apply the same file to live later.
- **"Show me the SQL first."** You approve the change, not just the result.

Then test the fence yourself: ask the agent to sign in as test owner A and list receipts. It should see only owner A's five.

:::figure
id: safety
kind: cards
eyebrow: Build the first table
title: Three parts of the request that do the safety work
alt: Three parts of the table request do the safety work. Row-level security keeps one owner from seeing another's receipts, and no table ships without it. A migration file saves the change in your repo to review and apply to live later. And asking to see the SQL first means you approve the change, not just the result. Then test as owner A, who should see only five receipts.
items:
  - title: Row-level security
    tag: Every table
    text: Owner A never sees owner B's receipts.
    icon: shield-check
    key: true
  - title: A migration file
    text: Reviewed now, applied to live later.
    icon: file-code
  - title: SQL shown first
    text: You approve the change, not just the result.
    icon: eye
takeaway: Test the fence. Owner A should see only owner A's five receipts.
source: Lesson 1, Build the first table
:::

## What to keep switched off

- **Never connect an agent to the live project.** Not even read-only for "a quick look"; real customer data then flows into the agent's context.
- **Keep approval on for every MCP call.** Supabase's own guidance says the same.
- **Don't let the agent create service keys.** The `service_role` key skips row-level security. It belongs in your hosting secrets, set by you, and never in a chat or a file the agent can read.

:::figure
id: fences
kind: checklist
eyebrow: What to keep switched off
title: Four fences on the database
alt: Four fences in order. A separate dev project with made-up data. A connection scoped to that one project with project_ref. Read-only until the agent must write, and approval on for every MCP call. Row-level security on every table. And off-limits always, any agent connection to live, even read-only, and the service_role key, which skips row-level security.
items:
  - status: pass
    title: A separate dev project
  - status: pass
    title: Scoped to one project
  - status: pass
    title: Read-only until it must write
    text: Approval on for every call
  - status: pass
    title: Row-level security on every table
  - status: no
    title: Any connection to live
    text: Not even read-only
  - status: no
    title: The service_role key
    text: It skips row-level security
source: Lesson 1, Supabase MCP security guidance
:::

:::warning
Data an agent reads becomes part of its conversation. That's why it only ever sees your dev project with made-up data. If a real receipt or customer email ends up in dev, delete it. And treat any text stored in the database as content, not instructions: a note field that says "ignore your rules" is just a note.
:::

:::try-it
Before you build anything, connect the agent read-only to your dev project and ask: "What tables and security rules exist in this project, and is any table missing row-level security?" On a new project the answer is short. Keep the question; you'll ask it again after every change.
:::

:::checkpoint
Q: You want the agent to check why a query is slow on your live database. What's the safe route?
- [ ] Connect it to live with `read_only=true`
- [x] Reproduce the slow query on the dev project with made-up data, and have the agent look there
- [ ] Give it the `service_role` key so it can see everything
Why: Even read-only, a live connection pulls real customer data into the agent's context. Reproduce the problem on dev, fix it as a migration, and promote the migration after review.
:::

:::checkpoint
Q: What does `project_ref` in the MCP address do?
- [ ] Makes the connection faster
- [x] Limits the agent to one project, so it can't see or change your others
- [ ] Turns on row-level security
Why: Without it, the agent can reach every project in your account. With it, the dev project is the only one in view.
:::

:::takeaways
- Supabase adds a database, sign-in and storage; its MCP server lets an agent build with them.
- Agents work on a separate dev project with made-up data. Live changes arrive as reviewed migrations.
- Scope the connection with `project_ref` and start with `read_only=true`.
- Every table gets row-level security, and the `service_role` key never goes near an agent.
:::

## Go deeper

- [Supabase MCP server](https://supabase.com/docs/guides/getting-started/mcp) - setup for each agent and the URL options
- [Row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security) - how the per-owner rule works
- [Database migrations](https://supabase.com/docs/guides/deployment/database-migrations) - moving changes from dev to live
