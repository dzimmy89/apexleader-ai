---
module: 1
lesson_number: 4
course: ai-marketing
template: v3
checked: 2026-12
needs: always-on-agents/3, ai-marketing/1
pairs: github-for-founders/2, get-found/10
---

# Lesson 4: Keep Launch Materials Current With Dots

:::video
id: mkt-l4-overview
kind: overview
status: paused
src: /learn/video/ai-marketing/mkt-l4-overview.mp4
captions: /learn/video/ai-marketing/mkt-l4-overview.vtt
poster: /learn/video/ai-marketing/mkt-l4-overview.jpg
transcript: Launch materials go stale the week after launch. The price changes, a feature ships, and the FAQ is wrong. This is AI Marketing, lesson four: keep launch materials current with Dots. In this lesson: a launch kit, a source of truth, tight rules, a weekly sweep, and checking the work. An OpenAI Dot is a persistent agent that keeps working after you close the chat. Put every asset that describes your offer in one Launch Kit folder. Then write one short, dated page called Offer Facts. When something changes, you change it there first. Every Monday, the Dot compares every asset against Offer Facts, and returns a table of mismatches with proposed fixes. You approve line by line. It prepares drafts and a pull request. You merge, and you replace the originals. It never sends, publishes or touches prices. First, the launch kit.
:::

:::key-concept
The things that describe your offer go stale fast. The price changes. A service is added. The FAQ is wrong. An OpenAI Dot is an AI helper that keeps working when you are away. It can watch one page of facts, spot what changed and propose updates to everything else, for your approval. Your site, your one-page flyer and your sales emails then all say the same thing.
:::

:::figure
id: map
kind: lessonmap
track: marketing
eyebrow: AI Marketing · Lesson 4 of 6
title: From mismatched prices to every asset saying the same thing
alt: You start with $129 on your pricing page and $149 in your one-pager. The lesson builds a launch kit around one Offer Facts page, sets up a Dot with tight rules, runs a weekly sweep you approve line by line, and checks the Dot's work. You finish with every launch asset in sync.
start:
  title: Three prices for one product
  text: Each mismatch costs trust, and assistants repeat it.
steps:
  - title: One source of truth
    text: A dated Offer Facts page, changed first
  - title: A Dot with tight rules
    text: One folder, one repo, never sends email
  - title: A weekly sweep
    text: A change list you approve in five minutes
end:
  big: In sync
  text: Site, one-pager, sales emails, FAQ and blurb all match Offer Facts.
source: AI Marketing, Lesson 4
:::

## What you'll be able to do

- Put everything that describes your offer in one place, with one page of facts
- Set up a Dot that may draft edits and may never send or publish
- Run a weekly "what changed" check that ends in a list you approve
- See what the Dot did, and stop it when you need to

## Before you start

You need:

- ChatGPT with Dots. Dots come with Pro and Business Premium, and are reaching the $20 Plus plan in stages. Check [OpenAI's plans](https://openai.com/chatgpt/pricing) and your own account.
- A Google Drive folder
- About 45 minutes

## Why this matters

For a one-person company, mismatches look careless. A buyer sees $129 on your pricing page, $149 on your flyer and a feature in your sales email that you dropped last month.

Each mismatch costs trust. AI assistants that read your pages repeat the mistakes.

Keeping eight documents in step is dull, exact work. That makes it a good job for AI, as long as a human approves what goes out.

## Dots in plain terms

A Dot keeps working after you close the chat. It has its own computer and browser online. It reaches your apps through connectors, which are the links you switch on in ChatGPT.

You control it with four things.

- **Connectors** decide which apps the Dot can reach.
- **Custom Rules**, in Settings, say what the Dot may do alone, what needs your yes and what it must never do.
- **Auto-review** checks a risky action against your rules before it runs.
- **Activity View**, in the desktop app, shows what the Dot is doing and lets you stop it.

:::figure
id: controls
kind: table
track: marketing
eyebrow: Dot controls · as of November 2026
title: The five controls you'll use
alt: Connectors decide which apps a Dot can reach. Custom Rules say what it may do alone, what needs approval and what it must never do. Auto-review checks consequential actions against your rules. Activity View shows its tasks and lets you stop it. Proactive research uses read-only tools only.
columns: Control | What it decides
rows:
  - Connectors | Which apps the Dot can reach, shared with your ChatGPT connectors
  - Custom Rules | Alone, needs your approval, or never. Such as never send email
  - Auto-review | Checks a consequential action against your rules first
  - Activity View | Its tasks, status and steps. Redirect or stop it
  - Proactive research | Read-only. It can't message people or change content
source: Lesson 4, What Dots and ChatGPT Space are
asof: Nov 2026
:::

## Step 1: Build the launch kit

1. Make a folder in Google Drive called `Launch Kit`.
2. Make a document in it called `Offer Facts`. Write a short, dated list: the name of your offer, who it is for, the price, what is included, what is not, any guarantee and your three main features.
3. Put a copy of everything else that describes your offer in the folder.

| Asset | Where it lives | Who can publish it |
|---|---|---|
| Source of truth | `Offer Facts` page | You |
| Website home and pricing pages | Your site repo | You, via pull request |
| One-pager PDF | Launch Kit folder | You |
| Sales email templates | Launch Kit folder | You |
| FAQ | Site and Launch Kit | You |
| Press or partner blurb (50 and 150 words) | Launch Kit folder | You |

You should have one folder with your Offer Facts page and your other documents.

From now on, when something changes, you change Offer Facts first. Everything else follows.

:::figure
id: truth
kind: org
track: marketing
eyebrow: Step 1 · the launch kit
title: One source of truth, five assets that follow it
alt: One dated Offer Facts page is the source of truth. The pricing and home pages change by pull request, and the one-pager, sales emails, FAQ and partner blurb live in the Launch Kit folder. You publish every one. When something changes, you change Offer Facts first.
top:
  title: Offer Facts
  text: Dated. Name, audience, price and plans, included, not included, guarantees, three features, links
  icon: file-check
nodes:
  - role: Website
    name: Home and pricing pages
    text: In your site repo
    gate: You, by pull request
  - role: Sales
    name: One-pager PDF
    text: Launch Kit folder
    gate: You publish
  - role: Sales
    name: Sales email templates
    text: Launch Kit folder
    gate: You publish
  - role: Support
    name: FAQ
    text: Site and Launch Kit
    gate: You publish
  - role: Partners
    name: 50 and 150-word blurb
    text: Launch Kit folder
    gate: You publish
action: When something changes, change Offer Facts first. Everything else follows.
source: Lesson 4, Step 1
:::

## Step 2: Set up the Dot with tight rules

1. In ChatGPT, make a Dot. Name it `Launch Dot`.
2. Connect only the Launch Kit folder. If your site's files are on GitHub, you can also connect that one repository.
3. Paste this as its job:

```text
Job: keep our launch materials consistent with the Offer Facts page.

Every Monday morning, compare every asset in the Launch Kit folder and our live
pricing and home pages against Offer Facts. For each mismatch, list:
asset | exact current text | proposed new text | which Offer Facts line it comes from.

You may: read the Launch Kit, read our website, create draft copies of documents
with your changes marked, open a pull request on the website repo for me to review.
You must ask me before: editing any original document.
You must never: send email or messages to anyone but me, publish, merge, change
prices in any billing or checkout tool, or delete files.
If Offer Facts itself looks wrong or out of date, stop and ask me.
```

4. Open **Settings**, then **Custom Rules**. Add each "must never" line there too. Then the product enforces it, and it is not just a request.

You should see your rules listed in Settings.

:::warning
A Dot can reach whatever its connectors reach. Do not connect your whole Drive, your billing or your checkout. Changing a price in a payment tool is a job for a human only. If a site needs a login, type it in the secure login form, never in the chat.
:::

:::video
id: mkt-l4-rules
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l4-rules.mp4
captions: /learn/video/ai-marketing/mkt-l4-rules.vtt
poster: /learn/video/ai-marketing/mkt-l4-rules.jpg
transcript: A Dot can reach whatever its connectors reach. So connect less than you think. Connect only the Launch Kit folder, and your site repository with permission to open pull requests. Nothing else: not your whole Drive, not your billing system, not your checkout. Then write the job in three tiers. It may read the kit and your website, create marked-up draft copies, and open a pull request for you to review. It must ask you before editing any original document. And it must never send email or messages to anyone but you, publish, merge, change prices in any billing tool, or delete files. Mirror those must-never lines in Custom Rules, so the product enforces them, not just the prompt. If Offer Facts itself looks wrong, the Dot stops and asks. And if a site needs a login, use the secure form, never the chat. Next: the weekly sweep.
:::

## Step 3: Run the weekly check

Try it now. Change one fact in Offer Facts, such as the price. Then tell the Dot:

```text
Show this week's launch-kit sweep as a table, most important first. Mark anything
that changes a price, a guarantee or a legal claim as HIGH. Don't group changes.
Then wait for my line-by-line approval.
```

You should see a table of mismatches, with the price lines marked HIGH.

Each week it then goes like this.

1. You update Offer Facts.
2. On Monday the Dot compares everything and returns the table.
3. You answer line by line: "Approve 1, 2 and 4. Reject 3."
4. The Dot makes marked-up draft copies. For the website, it opens a pull request.
5. You read the drafts, approve the website change yourself and replace the originals.

This takes about five minutes of your time a week.

:::figure
id: sweep
kind: flow
track: marketing
eyebrow: Step 3 · the weekly sweep
title: Five minutes of yours, once a week
alt: You update Offer Facts. On Monday the Dot compares every asset and lists mismatches. You approve, reject or reword each line. The Dot prepares marked-up drafts and one pull request. You merge it and replace the originals yourself.
steps:
  - title: Update Offer Facts
    text: For example, a new annual plan
    who: you
  - title: Dot compares every asset
    text: Monday, a table of mismatches
    icon: git-compare
  - title: Approve line by line
    text: '"Approve 1, 2, 4. Reject 3."'
    who: you
  - title: Dot drafts
    text: Marked-up copies and one pull request
    icon: file-pen-line
  - title: Merge and replace
    text: You publish every change
    who: you
source: Lesson 4, Step 3
:::

:::video
id: mkt-l4-sweep
kind: inline
status: paused
src: /learn/video/ai-marketing/mkt-l4-sweep.mp4
captions: /learn/video/ai-marketing/mkt-l4-sweep.vtt
poster: /learn/video/ai-marketing/mkt-l4-sweep.jpg
transcript: The sweep turns a week of drift into a five-minute review. Here's the loop. One: you update Offer Facts, say, with a new annual plan. Two: on Monday, the Dot compares every asset and returns a table: the asset, the exact current text, the proposed text, and the Offer Facts line it comes from. Anything that changes a price, a guarantee or a legal claim is marked high. Three: you reply line by line. Approve one, two and four. Reject three. Rewrite five. Four: the Dot creates marked-up draft copies, and opens one pull request for the website. Five: you read the preview, merge it yourself, and replace the originals. For the first month, open Activity View every week. Confirm the Dot only touched the kit and the repo, and spot-check two of its quotes against the real assets. Approving one draft gives it no ongoing permission. In the exercise, you'll run your first sweep.
:::

## Step 4: Check its work

For the first month, open Activity View once a week.

1. Confirm the Dot only touched the Launch Kit and your site's files.
2. Pick two of its "current text" quotes. Compare them with the real document.

If it misquoted, tell it, and add a line to its job. OpenAI says plainly that Dots still make mistakes. Approving one draft does not give it lasting permission to do more.

:::figure
id: check
kind: checklist
track: marketing
eyebrow: Step 4 · check its work
title: Weekly checks for the first month
alt: For the first month, open Activity View weekly and confirm the Dot only touched the Launch Kit and the repo, spot-check two of its current text quotes against the live asset, and if it misquoted, add a line to its job. Approving one draft never grants ongoing permission.
items:
  - title: Open Activity View
    text: Weekly, for the first month
  - title: Only the Launch Kit and the repo
    text: Nothing else touched
  - title: Spot-check two quotes
    text: Its "current text" against the live asset
  - title: Misquoted? Add a line to its job
    text: Tell it, then make it a rule
takeaway: Approving one draft doesn't give it permission to do more. Dots can still make mistakes.
source: Lesson 4, Step 4
:::

:::try-it
Write your Offer Facts page now: ten lines, dated today. Then open your home page and one other document. Look for any line that disagrees. Most owners find at least one.
:::

## If it goes wrong

- **The Dot finds nothing, but you know a price is wrong.** Check that the document is inside the Launch Kit folder and the folder is connected.
- **The Dot edited an original.** Restore the old version from the document's history. Add "never edit originals" to Custom Rules.
- **The table groups several changes in one row.** Say: "One change per row."
- **You do not have Dots yet.** Do steps 1 and 3 by hand in a normal ChatGPT or Claude chat. Attach the documents and paste the same request.

:::checkpoint
Q: You raised your price. The Dot's sweep finds the old price on your pricing page, your one-pager and in your Stripe checkout. What should the Dot do about Stripe?
- [ ] Update the Stripe price, since the change is approved in Offer Facts
- [x] Flag it for you; changing prices in a payment tool is a human-only job
- [ ] Ignore it, since Stripe isn't a launch asset
Why: Anything that changes money needs a human click, and agents never touch billing. The Dot's job is to find the mismatch and tell you.
:::

:::takeaways
- One dated Offer Facts page is the truth. Everything else follows it.
- A Dot's Custom Rules should enforce "draft and propose, never send or publish".
- The weekly check ends in a list you approve line by line.
- Activity View and spot checks keep the Dot honest. Billing stays with a human.
:::

## Go deeper

- [VentureBeat: OpenAI launches Dots and ChatGPT Space](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams) - what Dots do, with a launch-materials example
- [TechCrunch: OpenAI launches Dots](https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/) - how to start with a first Dot
- [OpenAI Help: Dots privacy, security and safety FAQs](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) - Custom Rules, Activity View, approvals and logins
