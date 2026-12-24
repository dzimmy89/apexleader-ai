# Lesson rules (template v3)

Written in December 2026 after a client, a contractor who had never used
these tools, said the lessons were too advanced to follow. Every new or
rewritten lesson follows these rules and sets `template: v3` in its front
matter. `scripts/test-lesson-readability.ts` and `scripts/test-lesson-links.ts`
run in CI and fail a v3 lesson that breaks the ones a script can check.

Write for one reader: a business owner who is good at their trade, uses a
phone and email every day, and has never opened a terminal.

## The ten rules

1. **Open in plain English.** The key concept says what the reader will be
   able to do, with no tool names they haven't met.
2. **Start with a "Before you start" section.** What they need (an account,
   a plan, a file), how long it takes, and what it costs. Checked in CI.
3. **Few new words.** A starter lesson uses at most 4 glossary words, a core
   lesson 8. Explain each the first time, in the sentence that uses it. The
   page adds a "Words in this lesson" box from `content/learn/glossary.json`.
   Add a word to the glossary before you use it in a lesson. Checked in CI.
4. **One tool per lesson.** Mention another tool only to link to its lesson.
5. **One action per step.** After each step that changes something, say
   what they should now see: "You should see ...".
6. **End the how-to with an "If it goes wrong" section.** The two or three
   things that most often go wrong and the fix for each. Checked in CI.
7. **No news in the body.** Prices, plan names and launch dates go in one
   short "What it costs" part, and the lesson carries `checked: YYYY-MM`.
   Checked in CI.
8. **Short sentences.** Grade 8 or lower on the site's reading check.
   Checked in CI.
9. **About 1,200 words, never more than 1,400.** If it needs more, split it.
   The first half keeps the old slug. Checked in CI.
10. **A starter exercise.** The exercise can be finished in 15 minutes with
    only what the lesson taught, and says what "done" looks like.

## Exercises

An exercise on `template: v3` follows the same voice and is checked in CI for
reading grade, the glossary-word cap for its level, a `**Time:** ... You'll need:`
line, a `## Done when` list and an example (an `:::example` block or a
figure with id `result`). Also:

- One action per numbered step, with a bold lead-in. Say what the reader
  should see after a step that changes something.
- Explain a new word in the step that uses it.
- End the steps with `## If you get stuck`: the two or three usual snags.
- The example shows the sample business and adds one line for a trades business.
- Keep the `:::coached` box. It is for coaching clients and may ask for more.
  The word cap does not count the coaching box or the warm-up question.

## Levels

- **Starter**: assumes nothing. Slug `lesson-00-...`, number 0.
- **Core**: the main path. Assumes the course's starter lesson.
- **Advanced**: optional. Other editors, agent plumbing, automation.

Set `"level"` on the course in `catalog.json`, and on a lesson only where it
differs from its course.

## Links between lessons

In front matter, as `course-id/lesson-number`, comma separated, at most 3 each:

```
needs: github-for-founders/1
pairs: claude-code/3, get-found/3
```

`needs` shows as "Before this lesson" at the top. `pairs` shows as "Works
well with" at the end. A core lesson never needs an advanced one.

## Never change

Course ids and lesson slugs. Links to lessons have been sent to people, and
the email series follow the lesson a reader arrived on.

## Example business

Rolling Ledger (bookkeeping for food trucks) stays the example. A starter
lesson adds one line showing the same idea in a trade business.
