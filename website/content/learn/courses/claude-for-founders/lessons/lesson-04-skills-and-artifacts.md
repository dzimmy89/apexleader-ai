---
module: 1
lesson_number: 4
course: claude-for-founders
template: v3
checked: 2026-12
needs: claude-for-founders/2
pairs: agent-skills/1
---

# Lesson 4: Skills and Artifacts

:::key-concept
A skill is a saved set of instructions for a job you repeat, such as "how we write the monthly client update". Claude follows it every time. An artifact is a finished piece of work Claude builds beside the chat, such as a document or a set of slides you can send. The skill is the method. The artifact is the result.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Claude for Founders · Lesson 4 of 5
title: From re-explaining every weekly task to a skill and a finished artifact
alt: Explaining the same weekly steps every time wastes your morning and gives uneven results. The lesson writes a skill as a SKILL.md with a sharp description, installs and tests it, then turns its output into Docs, Slides or Design artifacts you share safely. You finish with recurring work done your way and delivered as something you can send.
start:
  title: Re-explain every week
  text: The same client update, the same steps, uneven results.
steps:
  - title: Write a skill
    text: One workflow, a sharp description
  - title: Install and test
    text: A prompt that should trigger it, one that shouldn't
  - title: Ship an artifact
    text: Docs, Slides or Design, private until shared
end:
  big: 1 engine
  text: The skill is the process, the artifact is the output. Each week you supply only new facts.
source: Claude for Founders, Lesson 4
:::

## What you'll be able to do

- Have Claude make a finished document or slide deck you can export
- Save a job you repeat as a skill, by describing it
- Check that Claude uses the skill when it should
- Share an artifact without sharing more than you meant to

## Before you start

You need:

- A Claude account. Skills and artifacts are on every plan, including Free.
- One job you do the same way every week or month
- About 14 minutes

One setting has to be on. Click your name, then **Settings**, then **Capabilities**. Check that **Code execution and file creation** is switched on.

## Why this matters

Every business has jobs done the same way each time: a client update, a quote, a post in your voice. Explaining the steps every time wastes your morning and gives uneven results.

A skill writes the steps down once. An artifact turns the result into something you can send, with no other program open.

## Artifacts: work you can use

Start here. It is the quick win.

1. Open your Company HQ Project from Lesson 2 and start a chat.
2. Type:

```text
Create a Docs artifact: a one-page "what you get" sheet for a food truck
owner who asked what our monthly bookkeeping includes. Use our voice.
Say what is included, what is not, the price, and three steps to get started.
```

3. Press Enter.

You should see a finished page open beside the chat.

To change it, say what you want in the chat. Or click into the page and edit it yourself. When it is right, click **Export** and choose Word or PDF.

There are three kinds you will use most:

| Kind | Use it for | Exports to |
| --- | --- | --- |
| Docs | Quotes, checklists, policies, one-page sheets | Word, PDF, Google Docs |
| Slides | Sales decks, talks | PowerPoint, PDF, Google Slides |
| Design | A mock-up of a web page or a flyer | PDF, PowerPoint, a web page file |

:::figure
id: templates
kind: table
eyebrow: Artifacts
title: Which artifact template, and where it exports
alt: Since September 16, 2026, artifacts are on every plan. Docs suit proposals, SOPs and policies, exporting to Word, PDF, Markdown or Google Docs. Slides suit pitch and sales decks, exporting to PowerPoint, PDF or Google Slides. Design suits landing page mockups and one-pagers, exporting to ZIP, PDF, PowerPoint or HTML. Dashboards, in beta on Pro and up, show live charts in Claude.
columns: Template | Use it for | Exports to
rows:
  - Docs | Proposals, SOPs, policies, briefs | Word, PDF, Markdown, Google Docs
  - Slides | Pitch and sales decks, workshops | PowerPoint, PDF, Google Slides
  - Design | Landing page mockups, one-pagers | ZIP, PDF, PowerPoint, HTML
  - Dashboards (beta) | Live charts from connected data | View in Claude, Pro and up
source: Claude help center, What are artifacts
asof: October 2026
:::

A contractor might ask for a one-page "what to expect on install day" sheet to send with every quote.

## Before you share an artifact

An artifact starts private. You choose who can open it.

:::figure
id: sharing
kind: checklist
eyebrow: Sharing and data
title: Four checks before an artifact leaves your hands
alt: Artifacts start private. Before sharing, check for internal notes such as pricing in speaker notes. Check whether stored data is personal to each viewer or shared with everyone, up to 20 MB of text. Approve only the connected apps an artifact needs. Treat someone else's published artifact like a file from an unknown sender.
items:
  - title: Internal notes in the speaker notes?
    text: A deck with pricing notes still has them
    status: check
  - title: Personal or shared storage?
    text: Know which before entering anything sensitive
    status: check
  - title: Only the apps it needs
    text: Calendar or Slack, approved per artifact
    status: pass
  - title: Building on a stranger's artifact
    text: Treat it like a file from an unknown sender
    status: no
source: Lesson 4, Sharing and data
:::

- **Read it first.** A deck with your cost notes in it is still a deck with your cost notes in it.
- **Share with named people** when you can, not "anyone with the link".
- **Treat other people's artifacts like a file from a stranger.** Only build on ones from people you trust.

## Skills: write the method down once

A skill is a short document with a name, a one-line description and the steps. Claude reads the description. When your request matches it, Claude loads the steps and follows them.

:::figure
id: loading
kind: flow
eyebrow: How a skill loads
title: The description decides whether your skill runs
alt: Claude reads only each skill's name and description up front. When your request matches a description, it loads that skill's full instructions and follows them. So a vague description is the usual reason a skill gets skipped. Skills need code execution turned on in Settings, Capabilities, and are managed in Customize, Skills.
steps:
  - title: You ask
    text: '"Write this month''s update for Maria"'
    icon: message-circle
  - title: Claude scans descriptions
    text: Name and description only
    icon: scan-search
  - title: A description matches
    text: The full SKILL.md loads
    icon: book-open-check
  - title: It follows your steps
    text: Inputs, steps, rules, example
    icon: list-checks
takeaway: Skill skipped? Sharpen the description, or name the skill in your prompt.
source: Claude help center, Use skills in Claude
:::

The easy way to make one is to ask.

1. Start a new chat.
2. Describe the job the way you would teach it to a new hire:

```text
Help me make a skill called monthly-client-update.
It writes the monthly email to one of my bookkeeping clients.
I give you: the truck's name, the owner's first name, the month,
revenue, expenses, profit, and last month's profit.
Steps: open with one sentence on whether profit is up or down and by
how much. Show revenue, expenses and profit in a small table. Give one
plain observation and one thing the owner could do this month.
Rules: under 150 words, warm, no jargon, never tax advice.
Label it DRAFT FOR MY APPROVAL. Never send it.
Ask me anything you need, then create the skill.
```

3. Answer its questions. It builds the skill and gives you a file to download. Read what it wrote before you go on.
4. Click **Customize** in the bar on the left, then **Skills**.
5. Click **plus**, then **Create skill**, then **Upload a skill**. Pick the file you downloaded.

You should see the new skill in the list. Check that it is switched on.

## Test the skill

Try a request that should use it:

```text
Write this month's update for Maria at Taco Libre. September revenue $18,400,
expenses $14,280, profit $4,120. August profit was $3,510.
```

You should see a short email in the shape you described, labelled as a draft.

Then try one that should not use it, such as "What's a good name for a taco truck?" It should answer normally.

## What is inside a skill

You don't need this to use skills. It helps to know what you saved.

A skill is a folder with one file in it, called SKILL.md. The top has the name and the description. Under that are the steps, the rules and an example.

:::figure
id: skillmd
kind: annotated
eyebrow: Write your own skill
title: The parts of a SKILL.md
alt: A SKILL.md opens with a header holding the name, up to 64 characters, and the description, up to 200 characters, which decides when it loads. Then inputs to ask for if missing, numbered steps, rules such as under 150 words, never give tax advice and label it DRAFT FOR FOUNDER APPROVAL, and an example opening line.
file: monthly-client-update/SKILL.md
code: |
  name: monthly-client-update  [1]
  description: Write the monthly update email from  [2]
    a client's profit report numbers.
  ## Inputs to ask for if missing  [3]
  ## Steps: headline, 3 numbers, 1 observation, 1 action
  ## Rules: under 150 words, no tax advice, DRAFT  [4]
  ## Example opening  [5]
notes:
  - title: name
    text: Up to 64 characters
  - title: description
    text: Up to 200 characters. Decides when it loads.
  - title: Inputs
    text: What Claude asks for when you leave it out
  - title: Rules
    text: Your approval rule belongs here too
  - title: Example
    text: Shows the voice better than any rule
action: One workflow per skill. Read every file of any skill before you enable it.
source: Lesson 4, Write your own skill
:::

You can also write that file yourself and add it by hand. The Agent Skills and Plugins course shows how, and how to use one set of skills in several tools.

:::figure
id: install
kind: flow
eyebrow: Install it
title: From a folder to a switched-on skill
alt: To install a skill, create a folder named monthly-client-update with SKILL.md inside, zip it so the folder sits at the root of the zip, go to Customize, Skills, plus, Create skill, Upload a skill, upload the zip and make sure it is switched on. Then test it with one prompt that should trigger it and one that should not.
steps:
  - title: Make the folder
    text: monthly-client-update/SKILL.md
    icon: folder
  - title: Zip it
    text: The folder at the root of the zip
    icon: file-archive
  - title: Upload
    text: Customize, Skills, +, Upload a skill
    icon: upload
  - title: Switch it on, test
    text: One prompt that should trigger it, one that shouldn't
    icon: toggle-right
    who: you
source: Lesson 4, Write your own skill
:::

:::warning
Only add skills from people you trust, and read a skill before you switch it on. Never put a password or a secret code inside a skill.
:::

## Skills plus artifacts

The real gain comes from using both. A skill says how your quote is written. An artifact turns it into a page you export as a PDF. Each week you supply only the new facts.

:::try-it
Ask Claude: "Make a Docs artifact: a one-page checklist called 'Before I hit send', for any email, quote or post that leaves my business." Export it as a PDF and keep it by your keyboard.
:::

## If it goes wrong

- **Nothing opens beside the chat.** Ask for it by kind: "as a Docs artifact". On a phone, tap the card in the chat to open it.
- **Claude doesn't use your skill.** The description is too vague. Open the skill and make the description say exactly when to use it. Or name it: "Use my monthly-client-update skill."
- **Claude can't make the skill file.** Check that Code execution and file creation is on, in Settings, Capabilities.
- **The skill does too much.** One skill, one job. Split it in two.
- **You shared an artifact too widely.** Open it, click **Share**, and change who can see it.

:::checkpoint
Q: You saved a skill, but Claude keeps writing client updates its own way. What is the most likely fix?
- [ ] Save the same skill a second time
- [x] Make the skill's description clearly match the request, or name the skill when you ask
- [ ] Turn off memory
Why: Claude decides when to load a skill from its name and description. A vague description is the usual reason a skill gets skipped.
:::

:::takeaways
- An artifact is finished work you can edit, export and share
- A skill is a saved method for one job you repeat
- Make a skill by describing the job to Claude, then read it before you add it
- Pair a skill with an artifact for work you do every week
:::

## Go deeper

- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) - switching on, adding and safety
- [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) - what goes in a skill
- [What are artifacts and how do I use them?](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) - kinds, sharing and export
