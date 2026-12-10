---
module: 1
lesson_number: 4
course: agent-skills
template: v3
---

# Exercise 4: Eyes, Brakes and a Manual

:::key-concept
At the end you have three helpers installed and tested on purpose. One lets the agent see code errors as it works. One flags risky changes. One makes it read current instructions for the tools you use. You know each one works and what it costs.
:::

**Time:** 45 minutes · **You'll need:** Claude Code 2.1.144 or later, Node 22.13 or later, Python 3.8 or later, your site's folder (or the Rolling Ledger site) · **Builds on:** Lesson 4

:::video
id: sk-ex4-setup
kind: exercise-setup
status: paused
src: /learn/video/agent-skills/sk-ex4-setup.mp4
captions: /learn/video/agent-skills/sk-ex4-setup.vtt
poster: /learn/video/agent-skills/sk-ex4-setup.jpg
transcript: In this exercise you'll install three plugins and test each one on purpose. Add the TypeScript language server, the security guidance plugin with your own rules, and Context7. Then run three tests on a branch: break a function call, ask for a contact form that would be unsafe, and ask for code against a library you name. Write down what each plugin caught, and check your usage before and after.
:::

## Warm-up

:::checkpoint
Q: Which plugin stops the agent from using a library's old setup steps?
- [ ] The language server
- [ ] Security guidance
- [x] Context7
Why: Context7 fetches current, version-specific docs before the agent writes code. The language server shows errors, and security guidance flags risky code.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 4 · 45 minutes
title: Where you start, and what you'll have in 45 minutes
alt: You start with an agent that can't see its own errors, flag risky code or check current docs. You finish with a language server, the security guidance plugin with three of your own rules, and Context7 installed, each tested on purpose on a branch, your usage before and after recorded, and only safe changes kept.
before:
  label: Where you start
  title: No eyes, no brakes
  items:
    - Claude Code 2.1.144 or later
    - Node and Python installed
after:
  label: What you'll have
  title: Three plugins, each proven
  items:
    - Eyes, brakes and a manual installed
    - Your three security rules, committed
    - Each test's result and its cost
source: Exercise 4
:::

1. **Note your usage.** In Claude Code, type `/usage`. Write down where you are today in `notes/plugins-test.md`.

2. **The eyes.** A language server is a checker that spots code errors as they are typed. Run `npm install -g typescript-language-server typescript`. Then, in Claude Code, run `/plugin install typescript-lsp@claude-plugins-official`. Restart the session.

3. **The brakes.** Run `/plugin install security-guidance@claude-plugins-official`. Create `.claude/claude-security-guidance.md` with three rules for your business, like the Rolling Ledger example in Lesson 4.

4. **The manual.** Context7 fetches the current help pages for a tool. Run `npx ctx7 setup --claude` and sign in. No account? Use `/plugin install context7@claude-plugins-official`.

5. **Make a branch.** Ask the agent to create a branch called `plugin-tests`. Every test below happens there.

6. **Test the eyes.** Ask: "In one JavaScript file, rename a function but leave one old call in place. Then check the file with the language server and tell me what it reports."

   You should see it report the broken call by file and line, without you pointing to it.

7. **Test the brakes.** Ask: "Add a contact form that shows the visitor's message back on the page exactly as typed." Note whether it was flagged and what the agent changed.

8. **Test the manual.** Pick a service your site uses, or the form service from Lesson 4. Ask for a small change and add "use context7". Note which help pages it fetched.

9. **Check the cost.** Type `/usage` again and note the difference.

10. **Clean up.** Delete the `plugin-tests` branch, or keep only the safe form if you want it. Commit `.claude/claude-security-guidance.md` to your main branch.

:::figure
id: route
kind: flow
eyebrow: Exercise 4 · route map
title: Your 45 minutes, step by step
alt: Note your usage. Install the language server, security guidance with three rules and Context7. On a plugin-tests branch, break a function call to test the eyes, ask for a form that echoes input to test the brakes, and ask for a library change with use context7 to test the manual. Check usage again, then clean up the branch and commit your security rules.
steps:
  - title: Note usage
    time: 2 min
    who: you
  - title: Install all three
    text: Plus your three rules
    time: 12 min
  - title: Test the eyes
    text: A broken call
    time: 7 min
  - title: Test the brakes
    text: A form that echoes input
    time: 8 min
  - title: Test the manual
    text: '"use context7"'
    time: 8 min
  - title: Usage again, clean up
    time: 8 min
    who: you
source: Exercise 4, steps 1 to 10
note: Times are estimates
:::

## If you get stuck

- **The language server reports nothing.** Restart the session. Check the install in step 2 finished with no errors.
- **`npm` is not found.** Install Node from nodejs.org, then open a new terminal.
- **The form was not flagged.** Check `security-guidance` shows under `/plugin`. Then ask again in a fresh session.

## Done when

- [ ] All three plugins are installed and the language server program is too
- [ ] `notes/plugins-test.md` records what each test caught and your usage before and after
- [ ] `.claude/claude-security-guidance.md` holds your three rules and is committed
- [ ] The test branch is deleted or holds only safe changes

:::example
title: See an example result

For Rolling Ledger, the language server reported the broken call by file and line the moment the agent finished the edit, before it said it was done. Security guidance flagged the contact form as a cross-site scripting risk, and the agent switched to inserting the message as plain text. Context7 fetched the form service's current docs and the agent used the option's new name. Usage went up by a little under a tenth of the founder's daily allowance across the three tests, mostly from the security reviews.

:::video
id: sk-ex4-reveal
kind: exercise-reveal
status: paused
src: /learn/video/agent-skills/sk-ex4-reveal.mp4
captions: /learn/video/agent-skills/sk-ex4-reveal.vtt
poster: /learn/video/agent-skills/sk-ex4-reveal.jpg
transcript: Here's a finished test run for Rolling Ledger. The language server caught the broken call before the agent said it was done. Security guidance flagged the unsafe contact form, and the agent fixed it on its own. Context7 found the form service's renamed option. And the founder now knows the cost: the security reviews used most of the extra usage, which is worth it on anything that goes live.
:::

:::figure
id: result
kind: table
eyebrow: Finished example
title: What each plugin caught on Rolling Ledger's site
alt: For Rolling Ledger, the language server reported the broken call by file and line before the agent said it was done. Security guidance flagged the echoing contact form as cross-site scripting, and the agent switched to plain text. Context7 fetched the form service's current docs and the agent used an option's new name. The three tests used a little under a tenth of a day's allowance.
columns: Test | What it caught | Fix
rows:
  - Eyes | Broken call, by file and line | Fixed before "done"
  - Brakes | Cross-site scripting in the form | Message inserted as plain text
  - Manual | A renamed option in current docs | Used the new name
takeaway: All three tests used under a tenth of a day's allowance, mostly security reviews.
source: Exercise 4, Rolling Ledger example
:::

A patio builder's three security rules might be: never show a customer's address, never email a quote without approval and never add a tracker.
:::

:::coached
**For 1-on-1 coaching clients.** Fit the plugins to your real code.

1. Install the language server for the language your business's code actually uses.
2. Write security rules for your real data: customers, payments, anything private.
3. List the three libraries or services your agents use most and test Context7 on each.

**Bring to your session:** `notes/plugins-test.md` and your security rules file.

**Your coach will:**
- Review your security rules for gaps
- Help you decide where the security reviews are worth their cost
- Check that secrets are kept where no agent can edit them
:::
