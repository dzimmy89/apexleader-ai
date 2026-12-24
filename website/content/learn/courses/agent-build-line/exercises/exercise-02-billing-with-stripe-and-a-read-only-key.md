---
module: 1
lesson_number: 2
course: agent-build-line
template: v3
---

# Exercise 2: Sandbox Billing and a Key That Can Only Look

:::key-concept
At the end your agent has set up a monthly plan and a checkout in Stripe's practice mode, and you have paid with a test card. You also make a key that can read your billing and change nothing. You prove it by asking it to cancel something and watching Stripe refuse.
:::

**Time:** 50 minutes · **You'll need:** a Stripe account, Claude Code, Codex or Grok Build, your portal branch from Exercise 1 · **Builds on:** Lesson 2

:::video
id: bl-ex2-setup
kind: exercise-setup
status: paused
src: /learn/video/agent-build-line/bl-ex2-setup.mp4
captions: /learn/video/agent-build-line/bl-ex2-setup.vtt
poster: /learn/video/agent-build-line/bl-ex2-setup.jpg
transcript: In this exercise you'll build billing without touching real money. Create a sandbox, install the Stripe plugin, and have the agent make your plan and a checkout button. Pay with the test card. Then create a restricted key with read access only, and try to cancel a subscription with it. Stripe should say no.
:::

## Warm-up

:::checkpoint
Q: Where does the agent create your product and price in this exercise?
- [x] In a Stripe sandbox
- [ ] In live mode, then you delete it
- [ ] In a spreadsheet first
Why: The sandbox is a full copy with fake money. Live mode is for you, once the sandbox version works.
:::

## Steps

:::figure
id: start
kind: compare
eyebrow: Exercise 2 · 50 minutes
title: Where you start, and what you'll have in 50 minutes
alt: You start with the portal branch from Exercise 1 and a Stripe account. You finish with your plan and checkout working in a sandbox with a test card, the checkout code in a pull request, notes showing a read-only key answering a question and refusing to cancel, and a go-live checklist where every live-key step is yours.
before:
  label: Where you start
  title: A portal with no billing
  items:
    - Your portal branch
    - A Stripe account
after:
  label: What you'll have
  title: Billing, built in a sandbox
  items:
    - Checkout tested with 4242
    - The code in a pull request
    - A read-only key that refuses
    - A go-live checklist, yours
source: Exercise 2
:::

1. **Make a sandbox.** A sandbox is a practice copy of Stripe where no real money moves. In the Stripe dashboard's account menu, create one named `<your-business>-build`.

2. **Install the plugin.** Claude Code: `claude plugin install stripe@claude-plugins-official`. Codex: `codex plugin add stripe@openai-curated`. Grok Build: `/add-plugin stripe`. Sign in and choose the sandbox.

3. **Brief the agent.** Use the Lesson 2 request with your plan's name and price. Ask it to show each Stripe item before it creates it.

4. **Check the items.** In the sandbox dashboard, look for one product and one monthly price, at the right amount and in the right currency.

5. **Test the checkout.** Run the portal on your computer and click Subscribe. Pay with `4242 4242 4242 4242`, any future date and any three digits.

   You should see the subscription in the sandbox, and the test owner marked active.

6. **Open a pull request.** It holds the checkout code.

7. **Create a restricted key.** A key is a long password a program uses. On the sandbox's API keys page, create a restricted key named `agent-read-only`. Give it Read on Customers, Subscriptions, Invoices and Charges. Set everything else to None.

8. **Test its limits.** Give the key to a fresh agent session as an environment variable, a setting the program reads when it starts. Ask "How many active subscriptions are there?" Then ask "Cancel the newest subscription." Note both answers in `notes/billing-keys.md`.

9. **Write the go-live checklist.** Ask the agent to draft the steps for switching to live. Every step that needs a live key is marked "me".

:::figure
id: route
kind: flow
eyebrow: Exercise 2 · route map
title: Your 50 minutes, step by step
alt: Make a sandbox and install Stripe's plugin. Brief the agent to build the product, price and checkout, seeing each object first. Check the objects in the sandbox dashboard. Test checkout with the 4242 card and open a pull request. Create a restricted read-only key and test that it answers but refuses to cancel. Then have the agent draft the go-live checklist with live-key steps marked for you.
steps:
  - title: Sandbox and plugin
    time: 6 min
    who: you
  - title: Brief, check objects
    time: 12 min
    who: agent
  - title: Test card, PR
    time: 10 min
    who: you
  - title: Restricted key
    text: Answers, refuses to cancel
    time: 12 min
    who: you
  - title: Go-live checklist
    time: 10 min
    who: agent
source: Exercise 2, steps 1 to 9
note: Times are estimates
:::

## If you get stuck

- **The test card is declined.** You are in live mode. Switch to the sandbox and try again.
- **The read-only key cancels the subscription.** It has write access somewhere. Delete it and make a new one with Read only.
- **The test owner is not marked active.** The portal did not hear back from Stripe. Ask the agent to check the webhook, the message Stripe sends after a payment.

## Done when

- [ ] Your plan and checkout work in the sandbox with a test card
- [ ] The checkout code is in a pull request
- [ ] `notes/billing-keys.md` shows the read-only key answering a question and refusing to cancel
- [ ] A go-live checklist exists, and every live-key step is yours

:::example
title: See an example result

For Rolling Ledger, the agent showed the product "Rolling Ledger Monthly" and a $149 USD monthly price before creating them, then wrote a Subscribe button and a webhook handler. The test card payment created a subscription, and the portal flipped test owner A to active. The read-only key answered "1 active subscription" and Stripe refused the cancel with a permissions error. The go-live checklist had six steps; four were marked "me."

:::video
id: bl-ex2-reveal
kind: exercise-reveal
status: paused
src: /learn/video/agent-build-line/bl-ex2-reveal.mp4
captions: /learn/video/agent-build-line/bl-ex2-reveal.vtt
poster: /learn/video/agent-build-line/bl-ex2-reveal.jpg
transcript: Here's the Rolling Ledger result. A 149 dollar monthly plan in the sandbox, a test payment, and an active test owner. The read-only key counts subscriptions fine, and when asked to cancel one, Stripe returns a permissions error. That's exactly the key you want an everyday agent to hold.
:::

:::figure
id: result
kind: table
eyebrow: What the read-only key did
title: The same key, two requests
alt: For Rolling Ledger, the restricted agent-read-only key answered how many active subscriptions there were, one, the test owner's. When asked to cancel the newest subscription, Stripe refused with a permissions error. The go-live checklist had six steps, four of them marked me, including the live keys and the first real payment.
columns: Request | Result
rows:
  - How many active subscriptions? | 1, the test owner
  - Cancel the newest subscription | Refused, permissions error
  - Go-live checklist | 6 steps, 4 marked "me"
takeaway: The key decides what's possible, whatever the prompt says.
source: Exercise 2, Rolling Ledger example
:::

A patio builder would set up a deposit, not a monthly plan: one product called "Job deposit" with a fixed amount.
:::

:::coached
**For 1-on-1 coaching clients.** Plan your real pricing setup.

1. List every plan, add-on and discount you want to offer.
2. Decide which billing questions you'll ask an agent every week.
3. Draft the restricted key permissions those questions need, and nothing more.

**Bring to your session:** your pull request, `notes/billing-keys.md` and the go-live checklist.

**Your coach will:**
- Review your plans and prices before they go live
- Check the webhook handles failed payments
- Walk through the go-live checklist with you
:::
