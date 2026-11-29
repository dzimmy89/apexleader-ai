---
module: 1
lesson_number: 1
course: google-gemini
template: v2
---

# Lesson 1: The Gemini App and Models

:::key-concept
Gemini is Google's AI assistant, and the plan you pay for decides which models you can pick. Use the fast model for everyday work and the stronger model for hard thinking. Give it your business context once, and it becomes a useful junior teammate who already knows your Google account.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 1 of 5
title: From a generic chatbot to a junior teammate who knows your account
alt: Google changed which models each plan gets in October 2026, so it's easy to judge Gemini on the wrong model or overpay. The lesson picks a plan, matches the model to the job from Flash-Lite to Gemini 4 Argon, teaches Gemini your business through Customize, connected apps and attached files, and writes prompts that get usable first drafts. You finish with a teammate that knows your work.
start:
  title: A generic chatbot
  text: The wrong model, or the wrong plan.
steps:
  - title: Pick the plan
    text: AI Pro for most founders
  - title: Pick the model
    text: Start on Flash, step up
  - title: Teach it your business
    text: Customize, apps, real files
end:
  big: Teammate
  text: A junior who already knows your Google account.
source: Google Gemini, Lesson 1
:::

## What you'll be able to do

- Choose the right Gemini plan for a one-person business without overpaying
- Pick the right model for a job: Flash-Lite, Flash, Pro, or Gemini 4 Argon
- Set up the app so it knows your business and connects to the apps you use
- Write prompts that get a usable first draft instead of a generic one

## Why this matters

If you already run your business on Gmail, Drive and Google Calendar, Gemini is the AI that sits closest to your work. It can read the email thread you're stuck on, the proposal in your Drive, and the meeting on your calendar. That makes it a strong "staff member" for a solo founder. But in October 2026 Google changed which models each plan gets, so the free version you tried last spring may not be what you get today. Knowing the lineup keeps you from judging the tool on the wrong model, or paying for a tier you don't need.

## The plans in plain terms

Google sells Gemini on two tracks: personal plans tied to a regular Google account, and business plans tied to a Google Workspace or Gemini Enterprise account.

| Plan | What it's good for | Models in the Gemini app (Oct 2026) |
|---|---|---|
| Free | Trying it out | Flash-Lite only (Flash and Pro removed for free users from October 9, 2026) |
| Google AI Plus | Light daily use, Daily Brief | Flash-Lite and Flash |
| Google AI Pro | Most solo founders | Flash-Lite, Flash, Pro, and Gemini 4 Argon |
| Google AI Ultra | Heavy agent and video use | Everything, with the highest limits and first access to new features |
| Google Workspace business plans | Your business email and files | Gemini built into Gmail, Docs, Sheets and the Gemini app, with business data protections |

Prices change often, so check the current [Google AI plans page](https://gemini.google/subscriptions/) before you buy. A good default for a founder: Google AI Pro on your personal account while you're exploring, then a Workspace business plan once you have a business domain and customer data. Lesson 5 covers the business plans and Gemini Enterprise in more detail.

:::figure
id: plans
kind: table
eyebrow: The plans in plain terms
title: Which Gemini plan gets which models, October 2026
alt: Free gets Flash-Lite only, since Flash and Pro were removed for free users from October 9, 2026. Google AI Plus adds Flash. Google AI Pro, right for most solo founders, adds Pro and Gemini 4 Argon. Ultra has everything with the highest limits. Workspace business plans build Gemini into Gmail, Docs and Sheets with business data protections. Start on AI Pro, then move to Workspace with customer data.
columns: Plan | Models in the app | Good for
rows:
  - Free | Flash-Lite only | Trying it out
  - Google AI Plus | Flash-Lite, Flash | Light daily use
  - Google AI Pro | Adds Pro and Gemini 4 Argon | Most solo founders
  - Google AI Ultra | Everything, highest limits | Heavy agent and video use
  - Workspace business | Built into Gmail, Docs, Sheets | Customer data, your domain
takeaway: AI Pro while you explore, a Workspace plan once you hold customer data.
source: Lesson 1, Google AI plans page, October 2026
:::

Usage is compute-based. Heavier models and longer tasks use more of your allowance, and higher plans have higher limits.

## Pick the right model for the job

Open [gemini.google.com](https://gemini.google.com) or the Gemini app on your phone, Windows PC or Mac. The model menu sits by the prompt box. Here is how to think about each option:

- **Flash-Lite**: quick answers, rewording, simple lookups. Cheap on your allowance.
- **Flash** (currently 3.6 Flash, released July 21, 2026): your everyday workhorse. Summaries, drafts, analyzing a few documents, quick prototypes in Canvas.
- **Pro**: harder reasoning. Pricing decisions, contract comparisons, long documents.
- **Gemini 4 Argon** (in the Gemini app for AI Pro and Ultra since October 13, 2026): Google's newest frontier model, built for long, multi-step work like analyzing a financial report end to end. Use it when a task has many steps or a wrong answer is expensive.

Google has also said it is adding low, medium and high effort settings for each model. Higher effort means more careful answers and more of your usage limit. If you see the setting, start at medium and go up only when the answer feels thin.

A simple rule: start on Flash. If the answer is shallow or wrong, rerun the same prompt on Pro or Argon and compare. You'll quickly learn which jobs need the bigger model.

:::figure
id: models
kind: bars
eyebrow: Pick the right model
title: Start on Flash, step up when it's thin
alt: Four Gemini models from lightest to strongest. Flash-Lite handles quick answers and rewording cheaply. Flash, currently 3.6, is the everyday workhorse for summaries and drafts. Pro handles harder reasoning like pricing and contracts. Gemini 4 Argon is for long multi-step work where a wrong answer is expensive, and uses the most allowance. Start on Flash and rerun on Pro or Argon if shallow.
unit: relative depth
items:
  - label: Flash-Lite, quick rewording
    value: 1
    display: Light
  - label: Flash, everyday drafts
    value: 2
    display: Start here
    tone: ok
  - label: Pro, pricing and contracts
    value: 3
    display: Harder
  - label: Gemini 4 Argon, multi-step work
    value: 4
    display: Most careful
note: Heavier models use more of your allowance
source: Lesson 1, Pick the right model
:::

## Teach Gemini your business

A generic assistant gives generic answers. Fix that in three places.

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

**1. Customize.** In October 2026 Google added a Customize option in the left menu of the Gemini app. This is where you set how Gemini responds, add skills (reusable instructions, covered in Lesson 5), and connect apps. Write a short business profile there so every chat starts with it:

```text
I run a one-person business: bookkeeping for independent food truck owners in the US.
My customers are truck owners with 1 to 5 staff who hate paperwork.
I sell a monthly bookkeeping package and a one-time cleanup.
Write in plain American English, short sentences, no hype.
When you're not sure about a fact, say so and tell me what to check.
```

**2. Connect apps.** Gemini can connect to Gmail, Drive, Calendar and, as of October 2026, more than 40 outside apps such as Instacart, OpenTable and Adobe (most are in English in the US). Connect only what you'll use. Every connection is more data Gemini can read.

**3. Attach the real thing.** When you ask about a proposal, attach the proposal. Use the plus button to add a file from your computer or Drive. Gemini answers better from your document than from its memory.

## Prompts that produce usable work

A good prompt names the role, the goal, the input, and the output format. Compare these.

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

Then refine in the same chat: "Shorter." "Less formal." "Add a line offering a 10-minute call." Gemini keeps the context, so you don't start over.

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

Two other habits help:

- **Ask for options, then choose.** "Give me three headlines" beats "give me a headline."
- **Ask it to check itself.** "List any claims in this draft I should verify before sending."

:::try-it
Open Gemini, pick Flash, and paste: "Ask me five questions about my business, one at a time, then write a 100-word business profile I can paste into Customize." Answer the questions and save the profile.
:::

## Where Gemini lives

You'll meet Gemini in several places in this course:

- **The Gemini app** (web, phone, Windows with Alt + Space, and Mac): chat, Canvas, image generation, Deep Research and Tasks.
- **Gmail, Docs, Sheets, Drive** (Lesson 4): help inside the file you're working on.
- **Gemini Notebook, formerly NotebookLM** (Lesson 3): answers grounded only in sources you upload.
- **Skills and Tasks** (Lesson 5): reusable instructions and background agents.

:::warning
Treat any AI chat as a semi-public space. Don't paste passwords, full card numbers, bank logins or customer social security numbers. On a personal Google account, review your activity settings in the Gemini privacy hub before you upload customer files. For client data, a Workspace business account is the safer home.
:::

:::checkpoint
Q: You're on the free plan and Gemini gives you a shallow answer on a pricing question. What's the best next step?
- [ ] Assume Gemini can't do pricing and switch tools for good
- [x] Recognize free users only get Flash-Lite now, and test the same prompt on Pro or Argon with a paid plan or trial
- [ ] Rewrite the prompt in all caps so it takes the task more seriously
Why: Since October 2026 free users get only Flash-Lite. Judge Gemini on the model that fits the task before deciding it can't help.
:::

:::takeaways
- Your plan decides your models: free is Flash-Lite only, AI Pro adds Pro and Gemini 4 Argon.
- Start on Flash, move up to Pro or Argon when the work is hard or high stakes.
- Put a business profile in Customize and attach real files so answers fit your business.
- Keep secrets and sensitive customer data out of chats.
:::

## Go deeper

- [Google AI plans](https://gemini.google/subscriptions/) - current plans, limits and what each includes
- [Gemini Apps release notes](https://gemini.google/release-notes/) - dated list of new models and features, including 3.6 Flash and the Customize menu
- [Gemini 4 Argon is now available in the Gemini app](https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/) - Google's October 13, 2026 announcement
- [Gemini app limiting what models free and AI Plus users can access](https://9to5google.com/2026/10/03/gemini-model-limits-oct-26/) - 9to5Google on the October 2026 model changes
