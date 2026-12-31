---
module: 1
lesson_number: 1
course: google-gemini
template: v3
checked: 2026-12
needs: google-gemini/0
pairs: claude-for-founders/1, ai-basics/2
---

# Lesson 1: The Gemini App and Models

:::key-concept
Gemini is Google's AI assistant. The plan you pay for decides which versions of it you can pick. Use the fast one for everyday work and the stronger one for hard thinking. Tell it about your business once. Then it works like a junior teammate who already knows your Google account.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 1 of 5
title: From a generic chatbot to a junior teammate who knows your account
alt: Google changed which models each plan gets in late 2026, so it's easy to judge Gemini on the wrong model or overpay. The lesson picks a plan, matches the model to the job from Helium to Neon, teaches Gemini your business through Customize, connected apps and attached files, and writes prompts that get usable first drafts. You finish with a teammate that knows your work.
start:
  title: A generic chatbot
  text: The wrong model, or the wrong plan.
steps:
  - title: Pick the plan
    text: AI Pro for most founders
  - title: Pick the model
    text: Start on Helium, step up
  - title: Teach it your business
    text: Customize, apps, real files
end:
  big: Teammate
  text: A junior who already knows your Google account.
source: Google Gemini, Lesson 1
:::

## What you'll be able to do

- Choose the right Gemini plan for a one-person business without overpaying
- Pick the right model for a job: Helium, Neon or Carbon
- Set up the app so it knows your business and connects to the apps you use
- Write requests that get a usable first draft

## Before you start

You need:

- A Google account
- About 30 minutes

A **model** is one version of the AI. Bigger ones think harder and use more of your allowance.

## Why this matters

If you already run your business on Gmail, Drive and Google Calendar, Gemini sits closest to your work. It can read the email you are stuck on, the proposal in your Drive and the meeting on your calendar.

Google changed which models each plan gets in October 2026, and brought in new ones in November and December. The free version you tried last spring is not what you get today.

Knowing the lineup stops you judging the tool on the wrong model, or paying for a plan you do not need.

## The plans in plain terms

Google sells Gemini two ways. Personal plans go with a normal Google account. Business plans go with a Google Workspace account.

| Plan | What it's good for | Models in the Gemini app (Dec 2026) |
|---|---|---|
| Free | Trying it out | Auto only. Gemini picks a light model or Helium for each request |
| Google AI Plus | Light daily use, Daily Brief | You can pick Helium |
| Google AI Pro | Most solo founders | Helium and Neon (Neon replaced Argon in November 2026) |
| Google AI Ultra ($100 or $200 a month) | Heavy agent and video use | Everything, including Carbon and the Gemini Spark agent (US), with the highest limits |
| Google Workspace business plans | Your business email and files | Gemini built into Gmail, Docs, Sheets and the Gemini app, with business data protections |

Prices change often. Check the [Google AI plans page](https://gemini.google/subscriptions/) before you buy.

A good default: Google AI Pro on your personal account while you explore. Move to a Workspace business plan once you have a business email address and customer data.

:::figure
id: plans
kind: table
eyebrow: The plans in plain terms
title: Which Gemini plan gets which models, December 2026
alt: The free plan has Auto only, where Gemini picks a light model or Helium for each request. Google AI Plus lets you pick Helium. Google AI Pro, right for most solo founders, adds Neon. Ultra adds Carbon. Workspace business plans build Gemini into Gmail, Docs and Sheets with business data protections. Start on AI Pro, then move to Workspace with customer data.
columns: Plan | Models in the app | Good for
rows:
  - Free | Auto only, Gemini picks | Trying it out
  - Google AI Plus | Pick Helium | Light daily use
  - Google AI Pro | Adds Neon | Most solo founders
  - Google AI Ultra | Adds Carbon, highest limits | Heavy agent and video use
  - Workspace business | Built into Gmail, Docs, Sheets | Customer data, your domain
takeaway: AI Pro while you explore, a Workspace plan once you hold customer data.
source: Lesson 1, 9to5Google and Notebookcheck, December 2026
:::

Heavier models and longer jobs use more of your allowance. Higher plans have higher limits.

## Step 1: Pick the right model for the job

1. Open [gemini.google.com](https://gemini.google.com), or the Gemini app on your phone or computer.
2. Find the model menu by the typing box.

You should see the models your plan includes. On the free plan there is no menu, because Auto chooses for you.

- **Helium.** Your everyday workhorse since December 18, 2026. Summaries, drafts and reading a few documents.
- **Neon.** On AI Pro and Ultra. For harder thinking and long jobs, such as pricing decisions or comparing contracts.
- **Carbon.** On AI Ultra only. Most one-person businesses will not need it.

Helium also has a thinking level: low, medium or high. It starts on low. Try medium when an answer feels thin.

Google renames its models often. If the names in your menu differ, look for the everyday one and the stronger one.

Here is a simple rule. Start on Helium. If the answer is thin or wrong, run the same request on Neon and compare. You will soon learn which jobs need the bigger model.

:::figure
id: models
kind: bars
eyebrow: Pick the right model
title: Start on Helium, step up when it's thin
alt: Three Gemini models from everyday to strongest. Helium is the everyday workhorse for summaries and drafts. Neon handles harder reasoning like pricing and contracts and long multi-step work. Carbon, on AI Ultra only, is for the hardest jobs and uses the most allowance. Start on Helium and rerun on Neon if the answer is shallow.
unit: relative depth
items:
  - label: Helium, everyday drafts
    value: 1
    display: Start here
    tone: ok
  - label: Neon, pricing and contracts
    value: 2
    display: Harder
  - label: Carbon, hardest jobs (Ultra)
    value: 3
    display: Most careful
note: Heavier models use more of your allowance
source: Lesson 1, Pick the right model
:::

## Step 2: Teach Gemini your business

A general assistant gives general answers. Fix that in three places.

:::figure
id: teach
kind: cards
eyebrow: Teach Gemini your business
title: Three places to fix generic answers
alt: Fix generic answers in three places. Customize, in the left menu since October 2026, holds a short business profile every chat starts with. Connected apps such as Gmail, Drive, Calendar and 40-plus others let it read your work, so connect only what you'll use. Attaching the real file, like the proposal, beats asking from memory.
items:
  - title: Customize
    tag: Every chat
    text: A five-line business profile. Who you serve, what you sell, your voice.
    icon: user-cog
  - title: Connect apps
    tag: Only what you'll use
    text: Gmail, Drive, Calendar, and 40-plus others.
    icon: plug
  - title: Attach the real thing
    tag: Plus button
    text: The proposal itself beats Gemini's memory.
    icon: paperclip
source: Lesson 1, Teach Gemini your business
:::

1. **Customize.** In the left menu of the Gemini app, open **Customize**. Write a short business profile there, so every chat starts with it. Use this as a pattern:

```text
I run a one-person business: bookkeeping for independent food truck owners in the US.
My customers are truck owners with 1 to 5 staff who hate paperwork.
I sell a monthly bookkeeping package and a one-time cleanup.
Write in plain American English, short sentences, no hype.
When you're not sure about a fact, say so and tell me what to check.
```

A patio builder might write: "I build paver patios and walls for homeowners in one county."

2. **Connect apps.** Gemini can connect to Gmail, Drive, Calendar and many outside apps. Connect only what you will use. Each one is more data Gemini can read.
3. **Attach the real thing.** When you ask about a proposal, attach the proposal. Use the plus button to add a file from your computer or Drive.

You should see your profile saved in Customize.

## Step 3: Write a request that gets usable work

A good request names four things: the role, the goal, the background and the shape of the answer.

Weak:

```text
Write an email to a customer.
```

Strong:

```text
You're my client-success assistant.
Goal: get a food truck owner who missed two months of receipts to send them this week, without sounding annoyed.
Context: she's a good client, busy season, pays on time.
Output: a subject line and an email under 120 words, with one clear ask and a deadline of Friday.
Give me two versions: one warm, one more direct.
```

1. Paste the strong version into Gemini, changed to fit your business.

You should get two short emails you could almost send.

2. Refine in the same chat: "Shorter." "Less formal." "Add a line offering a 10-minute call."

Gemini remembers the chat, so you do not start over.

:::figure
id: prompt
kind: annotated
eyebrow: Prompts that produce usable work
title: Role, goal, context, output
alt: A strong prompt names the role, client-success assistant, the goal, getting a food truck owner who missed two months of receipts to send them this week without sounding annoyed, the context, a good busy client who pays on time, and the output, a subject and email under 120 words with one ask and a Friday deadline, in two versions. Then refine in the same chat.
lang: text
code: |
  You're my client-success assistant. [1]
  Goal: get her missed receipts this week, without sounding annoyed. [2]
  Context: a good client, busy season, pays on time. [3]
  Output: under 120 words, one ask, Friday deadline. Two versions. [4]
notes:
  - title: Role
    text: Who Gemini is for this job.
  - title: Goal
    text: The result, and the tone to avoid.
  - title: Context
    text: What it can't know on its own.
  - title: Output
    text: Length, the ask, a deadline, and options to choose from.
takeaway: Then refine in the same chat, "Shorter." "Less formal."
source: Lesson 1, Prompts that produce usable work
:::

Two more habits help.

- **Ask for options, then choose.** "Give me three headlines" beats "give me a headline".
- **Ask it to check itself.** "List any claims in this draft I should verify before sending."

:::try-it
Open Gemini, pick Helium if you have the menu, and paste: "Ask me five questions about my business, one at a time, then write a 100-word business profile I can paste into Customize." Answer the questions and save the profile.
:::

## Where Gemini lives

You will meet Gemini in several places in this course.

- **The Gemini app.** Chat, images, Deep Research and Tasks.
- **Gmail, Docs, Sheets and Drive.** Help inside the file you are working on. See Lesson 4.
- **Gemini Notebook, once called NotebookLM.** Answers only from files you upload. See Lesson 3.
- **Skills and Tasks.** Saved instructions and background jobs. See Lesson 5.

:::warning
Treat any AI chat as a half-public space. Do not paste passwords, full card numbers, bank logins or customers' Social Security numbers. On a personal Google account, review your activity settings before you upload customer files. For client data, a Workspace business account is the safer home.
:::

## If it goes wrong

- **You see no model menu.** You are on the free plan. Auto picks the model for you.
- **Answers feel generic.** Your profile is missing. Check Customize, and attach the real file.
- **You cannot find Customize.** Update the app. Menus move, so check the release notes in Go deeper.
- **You ran out of allowance.** Use Helium for everyday jobs and save Neon for hard ones.

:::checkpoint
Q: You're on the free plan and Gemini gives you a shallow answer on a pricing question. What's the best next step?
- [ ] Assume Gemini can't do pricing and switch tools for good
- [x] Recognize the free plan picks the model for you, and test the same prompt on Neon with a paid plan or trial
- [ ] Rewrite the prompt in all caps so it takes the task more seriously
Why: Free users get Auto only, and it may use a light model. Judge Gemini on the model that fits the task before deciding it can't help.
:::

:::takeaways
- Your plan decides your models. Free is Auto only. Plus lets you pick Helium. AI Pro adds Neon.
- Start on Helium. Move up to Neon when the work is hard or the stakes are high.
- Put a business profile in Customize and attach real files.
- Keep secrets and private customer data out of chats.
:::

## Go deeper

- [Google AI plans](https://gemini.google/subscriptions/) - current plans, limits and what each includes
- [Gemini Apps release notes](https://gemini.google/release-notes/) - dated list of new models and features
- [Gemini Helium](https://9to5google.com/2026/12/18/gemini-helium/) - 9to5Google, December 18, 2026
- [What free and AI Plus users get](https://www.notebookcheck.net/Gemini-Helium-replaces-Hydrogen-What-free-and-AI-Plus-users-get.1483508.0.html) - Notebookcheck, December 19, 2026
- [Gemini 4 Carbon comes to the Gemini app](https://9to5google.com/2026/11/10/gemini-app-4-carbon/) - 9to5Google, November 10, 2026
- [Gemini app limiting what models free and AI Plus users can access](https://9to5google.com/2026/10/03/gemini-model-limits-oct-26/) - 9to5Google on the October 2026 changes
