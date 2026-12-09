---
module: 1
lesson_number: 3
course: google-gemini
template: v3
checked: 2026-12
needs: google-gemini/1
pairs: validate-the-idea/2, google-gemini/2
---

# Lesson 3: NotebookLM

:::key-concept
NotebookLM was renamed Gemini Notebook in July 2026. It is an AI that answers only from the files you give it, and it shows the exact passage. That makes it the right tool for "what do my documents say?" Build one notebook per topic. It becomes a research assistant that knows your business files.
:::

:::figure
id: map
kind: lessonmap
eyebrow: Google Gemini · Lesson 3 of 5
title: From "the AI says" to "page 2 says, here's the line"
alt: A general chatbot answers from everything it ever read, so it sometimes makes things up. The lesson explains the NotebookLM to Gemini Notebook rename, builds one notebook per topic from your files, links and videos, asks questions that quote and cite sources, makes audio, video and reports in Studio, and decides what belongs in a notebook and what stays out. You finish with answers you can point to.
start:
  title: '"The AI says 30 days"'
  text: Answers from everything it ever read.
steps:
  - title: One notebook per topic
    text: Files, links, videos
  - title: Ask for quotes
    text: Every answer cited
  - title: Make things in Studio
    text: Audio, reports, mind maps
end:
  big: Cited
  text: '"Page 2 of our policy says 14 days. Here''s the line."'
source: Google Gemini, Lesson 3
:::

:::figure
id: vs
kind: compare
eyebrow: Gemini vs a notebook
title: Which one to ask
alt: The Gemini app answers from everything it learned plus the web, which suits drafting, brainstorming and general questions, but it can make things up. A notebook answers only from the sources you add and cites the exact passage, which suits policies, contracts, interview notes and competitor research, anything you need exactly right. If a notebook can't find it, your documents don't cover it.
before:
  label: The Gemini app
  title: Everything it ever read
  items:
    - Drafts, ideas, general questions
    - Can sound right and be wrong
after:
  label: A notebook
  title: Only your sources, cited
  items:
    - Policies, contracts, interview notes
    - Quotes the exact passage
    - '"Not found" means your docs don''t say'
source: Lesson 3, Why this matters
:::

## What you'll be able to do

- Explain the difference between asking Gemini and asking a notebook
- Build a notebook from your own files, web pages and videos
- Get answers with sources, short reports and audio summaries
- Decide what belongs in a notebook and what stays out

## Before you start

You need:

- A Google account
- Three things you already have: a service description, one email thread with a customer and one competitor's web page
- About 30 minutes

## Why this matters

A general chatbot answers from everything it ever read. That is why it sometimes makes things up.

A notebook answers from your files and shows where each answer came from. That is the difference between "the AI says our refund policy is 30 days" and "page 2 of our policy says 14 days, and here is the line".

Use it for policies, contracts, interview notes, competitor research and anything you need to get exactly right.

## The name change

On July 16, 2026, Google renamed NotebookLM to **Gemini Notebook**. It is still at [notebooklm.google](https://notebooklm.google/), and old links still work. You will see both names for a while. They are the same product.

Two things changed. Notebooks now show up in the Gemini app as well, so you can open the same notebook in either place. And on higher plans, a notebook can run its own calculations on your data.

This lesson says "notebook" for short.

:::figure
id: rename
kind: timeline
eyebrow: The name change
title: NotebookLM became Gemini Notebook
alt: On July 16, 2026 Google renamed NotebookLM to Gemini Notebook. It is still a standalone product at notebooklm.google and old links redirect. Notebooks now sync with the Gemini app. Each notebook gets a secure cloud computer that runs code on your data, first for AI Ultra and some Workspace add-ons, then AI Pro on the web. Notebooks are coming to AI Mode in Search.
items:
  - when: Jul 16
    title: Renamed Gemini Notebook
    text: Same product, old links redirect
  - when: Now
    title: Syncs with the Gemini app
    text: Open the same notebook in either place
  - when: Rolling out
    title: A cloud computer per notebook
    text: Ultra and Workspace add-ons first, then AI Pro
  - when: Coming
    title: Notebooks in AI Mode in Search
    tone: muted
source: Lesson 3, The name change
:::

## Step 1: Build your first notebook

1. Go to [notebooklm.google](https://notebooklm.google/). Sign in with the Google account that holds your business files.
2. Create a new notebook. Give it one clear topic, such as "Business policies" or "Competitor research".
3. Add sources. You can upload PDFs and other files. You can pick Docs, Slides and Sheets from Drive. You can paste web links, YouTube links or plain text.
4. Check the source list. Untick any source you do not want used for a question.

You should see your sources listed on one side of the notebook.

Limits on sources depend on your plan. Check the [help page on adding sources](https://support.google.com/gemininotebook/answer/16215270) for current numbers.

**One topic per notebook.** If you mix your refund policy with competitor blog posts, answers get muddy. Small notebooks give sharper answers.

:::figure
id: build
kind: flow
eyebrow: Build your first notebook
title: One topic, the right sources
alt: Go to notebooklm.google and sign in with the account that holds your business files. Create a notebook with one clear topic, such as Business policies. Add sources, PDFs, Docs, Slides and Sheets from Drive, web or YouTube links, or pasted text, or let it discover sources. Then check the source list and untick anything not needed for a question. Mixing topics makes answers muddy.
steps:
  - title: Sign in
    text: The account with your files
    icon: log-in
    who: you
  - title: One topic
    text: '"Business policies"'
    icon: notebook
    who: you
  - title: Add sources
    text: Files, Drive, links, YouTube
    icon: file-plus
  - title: Untick what's not needed
    icon: list-checks
    who: you
takeaway: One topic per notebook. Mixed topics give muddy answers.
source: Lesson 3, Build your first notebook
:::

## Step 2: Ask questions that use the sources

Ask the way you would ask an assistant who has read every file.

1. In the chat panel, paste one of these, changed to fit your files:

```text
Based only on these sources, what is our refund policy for the monthly package?
Quote the exact sentence and tell me which document it's in.
```

```text
Compare the three competitor pricing pages. Make a table: plan name, price, what's included, what's extra.
If a source doesn't say, write "not stated" rather than guessing.
```

```text
What questions do customers ask most often across these email exports?
Group them into themes and count how many times each theme comes up.
```

You should see an answer with small numbers in it.

2. Click a number. It jumps to the passage the answer came from.

If the notebook says it cannot find something, that is useful too. It means your documents do not cover it.

:::figure
id: ask
kind: table
eyebrow: Ask questions that use the sources
title: Three questions that get cited, checkable answers
alt: Three notebook questions for Rolling Ledger. Ask for the refund policy based only on the sources, quoting the exact sentence and naming the document. Ask for a competitor pricing table, writing not stated rather than guessing. Ask for the most common customer questions across email exports, grouped into themes with counts. Every answer carries numbered citations you can click.
columns: You ask | The guardrail
rows:
  - Our refund policy for the monthly package | Quote the sentence, name the document
  - Compare three competitor pricing pages | '"Not stated", never a guess'
  - Most common customer questions | Group into themes, with counts
source: Lesson 3, Ask questions that use the sources
:::

## Step 3: Make something from the notebook

The Studio panel turns your sources into other forms. What you see depends on your plan.

- **Audio Overview.** A podcast-style talk about your sources. Good for a drive.
- **Video Overview.** A narrated set of slides.
- **Reports.** Briefing docs, study guides and FAQs.
- **Mind map.** A picture of the main ideas.
- **Flashcards and quizzes.** Handy for training a future hire on your policies.

1. Pick one, such as Audio Overview.
2. Before you create it, add a note on what to focus on. For example:

```text
Focus on what a new client needs to know in their first month. Keep it under 8 minutes.
Skip anything about our internal pricing.
```

You should get a summary made only from your sources.

## What belongs in a notebook

| Good fits | Keep out |
|---|---|
| Your policies, service descriptions, FAQs | Passwords, bank details, secret keys |
| Interview notes and call transcripts (with consent) | Customer ID numbers or health data |
| Competitor pages and industry reports | Anything you're not allowed to share with Google under a client contract |
| Your Deep Research reports and their sources | Files you'll need to delete on request but might forget are uploaded |

Sharing works like Drive. You can share a notebook with a contractor and choose what they can do. Share the smallest notebook that does the job.

:::figure
id: fit
kind: compare
eyebrow: What belongs in a notebook
title: Good fits, and what stays out
alt: Good fits for a notebook are your policies, service descriptions and FAQs, interview notes and call transcripts with consent, competitor pages and industry reports, and your Deep Research reports. Keep out passwords, bank details and API keys, customer ID numbers or health data, anything a client contract forbids sharing with Google, and files you might forget to delete on request.
before:
  label: Keep out
  title: Secrets and sensitive data
  items:
    - Passwords, bank details, API keys
    - Customer ID numbers or health data
    - Anything a client contract forbids
after:
  label: Good fits
  title: What you need exactly right
  items:
    - Policies, service descriptions, FAQs
    - Interview notes, with consent
    - Competitor pages, research reports
takeaway: Share the smallest notebook that does the job.
source: Lesson 3, What belongs in a notebook
:::

:::try-it
Make a notebook called "My business basics". Add your three things. Ask: "Based only on these sources, what do customers seem to care about most?"
:::

:::warning
A notebook is only as safe as what you put in it. Before you upload client documents, check your client contracts and your Google account type. A Workspace business account has data protections that a personal account does not.
:::

## If it goes wrong

- **Answers are muddy.** The notebook mixes topics. Split it into two.
- **It says it cannot find the answer.** Your sources do not cover it. Add the right document.
- **A web link will not load as a source.** Copy the page's text and paste it in.
- **A Studio option is missing.** Your plan may not include it. Check the plans page.

:::checkpoint
Q: A contractor asks, "What's our cancellation notice period?" You want the exact answer from your policy, not a guess. Which tool fits best?
- [ ] A fresh Gemini chat with no files attached
- [x] A notebook with your policy documents, asking it to quote the line and cite the source
- [ ] Deep Research on "standard cancellation notice periods"
Why: A notebook answers only from your sources and cites the passage, so you get your policy, not the internet's average.
:::

:::takeaways
- NotebookLM is now called Gemini Notebook. Same product, same address, and it shows in the Gemini app too.
- Notebooks answer from your sources and show where each answer came from.
- Keep one topic per notebook. Add only what you are happy to share with Google.
- Use Studio to turn sources into audio, video, reports and training material.
:::

## Go deeper

- [NotebookLM is now Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) - Google's July 16, 2026 announcement
- [Google Workspace Updates: NotebookLM is now Gemini Notebook](https://workspaceupdates.googleblog.com/2026/07/notebooklm-now-gemini-notebook.html) - details for Workspace accounts
- [Add or discover new sources for your notebook](https://support.google.com/gemininotebook/answer/16215270) - official help on source types and limits
- [Google AI plans](https://gemini.google/subscriptions/) - notebook limits by plan
