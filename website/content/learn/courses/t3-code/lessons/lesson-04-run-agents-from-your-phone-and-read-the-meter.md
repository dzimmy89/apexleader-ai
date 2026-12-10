---
module: 1
lesson_number: 4
course: t3-code
template: v3
checked: 2026-12
needs: t3-code/1
pairs: run-the-company/3, always-on-agents/1
---

# Lesson 4: Run Agents From Your Phone and Read the Meter

:::video
id: t3-l4-overview
kind: overview
status: paused
src: /learn/video/t3-code/t3-l4-overview.mp4
captions: /learn/video/t3-code/t3-l4-overview.vtt
poster: /learn/video/t3-code/t3-l4-overview.jpg
transcript: Two last pieces make the desk pay off. First, your phone becomes a remote. Your computer keeps doing the work while you start jobs and approve changes from anywhere, so agents don't sit waiting for you. Second, the Usage page shows what every plan did this week in one place. In this lesson you'll pair your phone safely and build a Friday usage report that tells you which plan to keep, upgrade or drop.
:::

:::key-concept
With T3 Code, your computer does the work and your phone is only a remote. You can start a job on your site from a café and approve the change from the queue at the bank. The builders run at home. The Usage page then shows how much each plan did. A short weekly review turns those numbers into a choice: keep, upgrade or drop each plan.
:::

:::figure
id: map
kind: lessonmap
eyebrow: T3 Code · Lesson 4 of 4
title: From agents waiting on your desk to a remote and a meter
alt: Agents stall while they wait on you, and without one view of usage you guess whether each plan earns its keep. The lesson pairs your phone safely as a remote for the host computer, keeps approval on away from your desk, reads T3 Code's Usage page and its API-equivalent cost, and writes a Friday report that decides to keep, upgrade or drop each plan.
start:
  title: Jobs wait for your desk
  text: And plan choices are a guess.
steps:
  - title: Pair your phone
    text: Private network first
  - title: Approve from anywhere
    text: Supervised stays on
  - title: Read the meter
    text: Tokens, cost, by plan
end:
  big: Keep, upgrade, drop
  text: A Friday decision for each plan, from your own numbers.
source: T3 Code, Lesson 4
:::

## What you'll be able to do

- Connect your phone or another computer to T3 Code safely
- Start and approve work away from your desk, with approval kept on
- Read T3 Code's Usage page and know what its "cost" number means
- Write a weekly usage report that decides each plan's future

## Before you start

You need:

- T3 Code running on your computer with Supervised mode on (Lesson 1)
- A phone with the T3 Code app from the App Store or Google Play
- About 30 minutes

## Why this matters

Builders stall when they wait on you. A job that needs one approval at 2pm can sit until you are back at your desk at 6pm. Running T3 Code from your phone removes that wait.

And without one view of your usage, it is hard to know if your $100 plan earns its keep or if a $20 plan would do. Most solo founders guess. The weekly report swaps the guess for your own numbers.

## Your phone is a remote

T3 Code runs on one computer, the **host**. That is where your builders are installed and signed in. Every other device is a remote that controls it. The host must stay on and awake. It does all the work.

There are three ways to connect.

:::figure
id: connect
kind: picker
eyebrow: Your phone is a remote
title: How should your phone reach the host?
alt: Three ways to connect a client as of version 0.1.6. Your home network pairs while both devices share Wi-Fi, for working around the house. Tailscale is a private network between your own devices, for working away from home privately. T3 Connect is Ping Labs' managed Cloudflare tunnel, the quickest setup, free for now for up to 3 hosts, but it adds a service in the middle.
question: Where will you be when you approve work?
options:
  - name: Home network
    tag: Private
    when: Around the house
    text: Pair on the same Wi-Fi
  - name: Tailscale
    tag: Private
    when: Away from home
    text: npx t3@latest pair --tailscale
  - name: T3 Connect
    tag: Quickest
    when: You want the fastest setup
    text: A managed tunnel. Free for up to 3 hosts, for now.
source: Lesson 4, Your phone is a remote
:::

| Way | How | Best for |
|---|---|---|
| Your home network | Pair while both devices are on the same Wi-Fi | Working around the house |
| Tailscale | A private network between your own devices | Working away from home, kept private |
| T3 Connect | Ping Labs' managed connection | The quickest setup. Free for now, for up to 3 host computers per account |

Builds from December 2026 link the machines on your account through T3 Connect on their own. Check Settings for it first.

## Step 1: Pair your phone

1. On the host, open **Settings → Connections**.
2. Create a pairing link. You get a link and a QR code.
3. On your phone, open the T3 Code app and scan the code.

You should see your projects and threads on your phone.

:::figure
id: remote
kind: flow
eyebrow: Host and clients
title: Your computer works, your phone is the remote
alt: The host computer at home runs Claude Code, Codex and Grok Build and holds the Rolling Ledger project. It creates a pairing link and QR code. A phone or laptop browser scans it and connects over home Wi-Fi or Tailscale, with T3 Connect as an option. You queue jobs and approve diffs from the phone, while the host stays awake and does all the work.
steps:
  - title: Host at home
    text: Agents and the project, awake
    icon: monitor
  - title: Pairing link and QR
    text: Treat it like a password
    icon: qr-code
    tone: bad
  - title: Phone connects
    text: Home Wi-Fi or Tailscale
    icon: smartphone
  - title: You queue and approve
    text: Read the diff before you tap
    icon: check-check
    who: you
source: Lesson 4, Your phone is a remote
:::

## Step 2: Keep it safe

- **Treat the pairing link like a password.** Anyone who has it can run commands in your projects. Do not post it, screenshot it into a chat or email it.
- **Prefer a private network.** Use your home network or Tailscale first. T3 Connect is fine, but it adds a service in the middle.
- **Keep Supervised mode on.** Approval on your phone is still approval. Read the change before you tap.
- **Check who is connected.** **Settings → Connections** lists approved devices. Remove any you do not know, and any old phone.

:::figure
id: safe
kind: checklist
eyebrow: Keep it safe
title: Four rules for a paired phone
alt: Treat the pairing link like a password, since anyone who has it can run commands in your projects. Prefer your home network or Tailscale over a managed service. Keep Supervised mode on, because approval on your phone is still approval. Check Settings, Connections and remove any client you don't recognise or an old phone.
items:
  - status: no
    title: Share the pairing link
    text: Not in a post, chat, screenshot or email
  - status: pass
    title: Private network first
    text: Home Wi-Fi or Tailscale
  - status: pass
    title: Supervised mode on
    text: Read the diff before you tap
  - status: check
    title: Settings, Connections
    text: Remove old phones and unknown clients
source: Lesson 4, Keep it safe
:::

:::video
id: t3-l4-pairing
kind: inline
status: paused
src: /learn/video/t3-code/t3-l4-pairing.mp4
captions: /learn/video/t3-code/t3-l4-pairing.vtt
poster: /learn/video/t3-code/t3-l4-pairing.jpg
transcript: Here's pairing over Tailscale. On the host Mac, we run npx t3 pair with the tailscale option, and a QR code appears. We scan it with the T3 Code app on the phone. Now the phone shows the same Rolling Ledger threads. We queue a job, and when the diff is ready we read it and approve it from the phone. The Mac at home did all the work. Last, we check Settings, then Connections, to see the phone listed.
:::

## Step 3: Read the meter

T3 Code's **Usage** page adds up usage from the threads on your host.

1. Open the **Usage** page.
2. Set the range to the last 7 days.
3. Group by **provider**, which means by builder.
4. Switch between **tokens** and **cost**. Tokens are the units AI usage is counted in.

You should see one row or bar for each builder, with its share of the week's work.

Two cautions.

:::figure
id: meter
kind: compare
eyebrow: Reading the meter
title: What the Usage page's "cost" is, and isn't
alt: The Usage page combines Codex, Claude and Grok usage from threads on your host, by tokens or cost, by provider, model or day, with caching savings. Its cost is API-equivalent, what the same work would cost at API prices, not your bill. It only counts work run through T3 Code on this host, so check each provider's own usage screen for limits.
before:
  label: It isn't
  title: Your bill
  items:
    - On a plan, you pay the plan price
    - Work in other apps isn't counted
    - Plan limits live on each provider's screen
after:
  label: It is
  title: API-equivalent value
  items:
    - $180 of work on a $20 plan is good value
    - By provider, model or day
    - Caching savings shown
source: Lesson 4, Reading the meter
:::

- **"Cost" is not your bill.** It is what the same work would have cost if you paid per use. On a subscription you pay the plan price, whatever this number says. It is still useful. If a $20 plan shows $180 of work in a week, it is good value.
- **It only counts what ran through T3 Code on this host.** Work you did in the Claude app, Grok Build's own window or the ChatGPT app is not included. For plan limits, check each company's own usage screen too.

:::video
id: t3-l4-usage-page
kind: inline
status: paused
src: /learn/video/t3-code/t3-l4-usage-page.mp4
captions: /learn/video/t3-code/t3-l4-usage-page.vtt
poster: /learn/video/t3-code/t3-l4-usage-page.jpg
transcript: This is the Usage page after a week on the Rolling Ledger site. We set the range to seven days and group by provider. Claude and Codex both show tokens, and switching to cost shows the API-equivalent value. Remember, that's not your bill. It's what the same work would cost on the API. Grouping by day shows Thursday was the heavy day, which matches the pricing feature we routed in Lesson 2.
:::

## Step 4: Write the Friday usage report

Once a week, spend ten minutes on a short report. Use one row for each plan you pay for.

| Plan | Price | Tokens this week | Limit hits | Pay-per-use value | Decision |
|---|---|---|---|---|---|

Then decide each row with three rules of thumb.

- **Upgrade** if you hit that plan's limit more than twice in the week and waiting cost you real work.
- **Downgrade or drop** if you used well under a third of the plan for two weeks in a row, or your routing card no longer sends it any jobs.
- **Keep** everything else, and look again next Friday.

You should see one decision in every row.

A patio builder who pays for two plans but sends every job to one has an easy call: drop the other.

Feed the report into the weekly review in the Capstone, Run the Company for a Week.

:::figure
id: report
kind: table
eyebrow: The Friday usage report
title: Keep, upgrade or drop, one row per plan
alt: An example Friday report. Claude Pro at 20 dollars hit its limit twice, so keep it. ChatGPT Plus at 20 dollars hit its limit three times, so upgrade. Grok Plus at 8 dollars had almost no jobs and no limit hits, so drop it. Rules of thumb are upgrade after more than two limit hits, drop under a third used two weeks running, otherwise keep.
columns: Plan | Price | Limit hits | Decision
rows:
  - Claude Pro | $20 | 2 | Keep
  - ChatGPT Plus | $20 | 3 | Upgrade
  - Grok Plus | $8 | 0, few jobs | Drop
takeaway: Upgrade after more than 2 hits. Drop under a third used two weeks running. Otherwise keep.
note: Example only
source: Lesson 4, The Friday usage report
:::

## If it goes wrong

- **Your phone cannot reach the host.** The host is asleep or off. Wake it. Away from home, you need Tailscale or T3 Connect.
- **The pairing link does not work.** Links expire. Create a new one in Settings → Connections.
- **The Usage page looks too low.** It only counts work run through T3 Code. Check each company's own usage screen.
- **You shared the pairing link by mistake.** Open Settings → Connections and remove every device you do not know.

:::warning
A phone that's paired to T3 Code can run commands on your computer. Lock your phone, remove old devices from Settings → Connections, and never share the pairing link. Before you upgrade any plan because of the report, check the company's own usage screen and pricing page. T3 Code's numbers only cover work it ran.
:::

:::try-it
Open T3 Code's Usage page, set the range to 7 days and group by provider. Which plan did the most work this week? Now switch to cost. Is any plan showing less API-equivalent value than its price?
:::

:::checkpoint
Q: Your Usage page shows $180 of API-equivalent cost this week on your $20 Claude plan. What does that mean?
- [ ] You owe Anthropic $180
- [x] The work would have cost about $180 at API prices, and you paid the $20 plan price
- [ ] T3 Code will charge you the difference
Why: On a subscription you pay the plan price. API-equivalent cost shows what the same work would cost on the API, which tells you how much value the plan gave you.
:::

:::checkpoint
Q: Who does the actual work when you start a job from your phone?
- [ ] The phone
- [x] The host computer where your agents are installed and signed in
- [ ] Ping Labs' servers
Why: The phone is only a remote. The host must stay on, and it runs the agents, edits the files and sends the work to each provider.
:::

:::takeaways
- Your computer is the host and does the work. A phone or browser is only a remote.
- Pair over your home network or Tailscale first. Treat the pairing link like a password.
- The Usage page's cost is what the work would cost per use. It is not your bill.
- A ten-minute Friday report decides keep, upgrade or drop for every plan.
:::

## Go deeper

- [T3 Code FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) - remote access, T3 Connect, Tailscale and privacy
- [A deep dive into T3 Code](https://flaviocopes.com/t3-code/) - pairing, connections and the Usage page
- [T3 Code: the Limits tab in progress](https://github.com/pingdotgg/t3code/pull/9507) - how plan quotas will show
- [Tailscale](https://tailscale.com/) - a private network between your own devices
