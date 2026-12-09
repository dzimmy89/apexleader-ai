---
module: 1
lesson_number: 2
course: agent-build-line
template: v3
checked: 2026-12
teaches_words: true
needs: agent-build-line/1
pairs: ai-accounting/3, ai-sales/8
---

# Lesson 2: Billing With Stripe and a Read-Only Key

:::video
id: bl-l2-overview
kind: overview
status: paused
src: /learn/video/agent-build-line/bl-l2-overview.mp4
captions: /learn/video/agent-build-line/bl-l2-overview.vtt
poster: /learn/video/agent-build-line/bl-l2-overview.jpg
transcript: Money is where an agent mistake costs the most. A wrong price, a duplicate charge, a refund nobody asked for. Stripe gives agents a way in that's built for this: an official plugin and MCP server, a sandbox full of fake money, and restricted keys that can only read. In this lesson you'll set up Rolling Ledger's 149 dollar monthly plan in a sandbox with an agent, have it build the checkout, and give your everyday agent a key that can look at your live billing but never change it.
:::

:::key-concept
Stripe takes card payments. It gives you three safety tools for AI. A **sandbox** is a copy of your account with fake money. The AI can build and test anything there. The **Stripe plugin** lets the AI create products, prices and checkout links. A **restricted key** is a key with only the permissions you tick. A read-only one lets an AI answer "how many trucks paid this month?" and nothing else. The AI builds in the sandbox. A person switches it to live.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Lesson 2 of 6
title: From payment links by hand to billing an agent built safely
alt: Rolling Ledger's founder sends a 149 dollar payment link by hand after each call, and the portal needs real billing. The lesson creates a Stripe sandbox with fake money, installs Stripe's plugin so the agent builds a monthly subscription and checkout there, creates a restricted read-only key for live billing questions, and keeps the switch to live in the founder's hands.
start:
  title: Links by hand
  text: After every sales call.
steps:
  - title: A sandbox
    text: Fake money, test cards
  - title: Agent builds billing
    text: Product, checkout, webhook
  - title: A read-only key
    text: Questions, never refunds
end:
  big: $149 a month
  text: Live billing, switched on by you.
source: The Agent Build Line, Lesson 2
:::

## What you'll be able to do

- Create a Stripe sandbox and know why the AI works there
- Install the Stripe plugin in Claude Code
- Have the AI build a monthly subscription and a checkout page with fake money
- Create a read-only key for questions about live billing
- Keep the switch to live in your own hands

## Before you start

You need:

- A Stripe account
- The portal project from Lesson 1
- A password manager for keys
- About an hour

If you only send a payment link now and then, you do not need this lesson. Stripe's own dashboard does that.

## Why this matters

Rolling Ledger sells one plan: $149 a month. Today the founder sends a payment link by hand after each sales call.

The portal needs real billing. A checkout page. A monthly charge. The portal unlocking when the charge succeeds.

That is code AI writes well. It is also money AI should not touch alone. So the AI builds under rules that make a costly mistake hard.

## Step 1: Make a sandbox

1. Open the Stripe dashboard.
2. Open the account menu and create a **sandbox**.

You should see a separate copy of your account with its own keys and no real customers.

The sandbox takes test cards like `4242 4242 4242 4242`. Nothing in it charges anyone. Everything the AI builds in this lesson happens there.

:::figure
id: sandbox
kind: compare
eyebrow: Sandbox first
title: Where the agent works, and where it never does
alt: The Stripe sandbox is a separate copy of your account with its own keys, customers and test cards like 4242 4242 4242 4242, where nothing charges anyone and the agent builds everything. Live mode has real customers and money. You recreate the product there yourself, or run the agent's script with a live key you control.
before:
  label: Live mode
  title: Real money, yours only
  items:
    - Real customers and cards
    - You recreate the product
after:
  label: Sandbox
  title: Fake money, the agent's workshop
  items:
    - Its own keys and customers
    - Test card 4242 4242 4242 4242
    - Nothing charges anyone
source: Lesson 2, Sandbox first
:::

## Step 2: Install the Stripe plugin

Ask Claude Code to run this for you:

```bash
# Claude Code
claude plugin install stripe@claude-plugins-official

# Codex
codex plugin add stripe@openai-curated
```

In Grok Build, type `/add-plugin stripe` in the agent panel.

The plugin signs you in through the browser. It also adds Stripe's own skills, so the AI follows Stripe's current advice. When it asks which account, **pick the sandbox.**

You should see Stripe listed when you type `/plugin`.

## Step 3: Have the AI build billing in the sandbox

```text
In the Stripe sandbox, create a product "Rolling Ledger Monthly" with a
$149 USD monthly price. Then add a checkout page to the portal: a Subscribe
button that opens Stripe Checkout, and a webhook handler that marks the
owner's account active when the first payment succeeds.
Use the Stripe skills for current best practice. Show me each Stripe
object before you create it.
```

A webhook is a message Stripe sends your site when something happens, such as a payment going through.

You should see each product and price described before it is created. Then pay with the test card. The test owner's account should turn active.

A patio builder could do the same for a deposit: one product, "Patio deposit", with a fixed price.

:::video
id: bl-l2-sandbox-checkout
kind: inline
status: paused
src: /learn/video/agent-build-line/bl-l2-sandbox-checkout.mp4
captions: /learn/video/agent-build-line/bl-l2-sandbox-checkout.vtt
poster: /learn/video/agent-build-line/bl-l2-sandbox-checkout.jpg
transcript: Here the agent works in the Rolling Ledger sandbox. It shows the product and the 149 dollar monthly price before creating them, then writes the checkout button and the webhook handler. We pay with the test card 4242, and the dashboard shows a new subscription with fake money. The portal flips the test owner to active. Nothing here touched a real card.
:::

## Step 4: Make a read-only key for everyday questions

Once billing is live, you will want to ask who paid, who failed and how many joined this month. The AI that answers should not be able to issue refunds.

1. In the live dashboard, open the API keys page.
2. Choose **create a restricted key**.
3. Name it `agent-read-only`.
4. Set **Read** on Customers, Subscriptions, Invoices and Charges. Leave everything else at **None**.
5. Copy the key. Stripe shows it once. It starts with `rk_live_`.
6. Save it in your password manager.

Give it to your reporting AI only as a setting on your own computer. Do not paste it into a chat. Ask Claude Code how to set it without showing the key in the chat.

Then ask:

```text
How many active Rolling Ledger subscriptions are there, how many
invoices failed this month, and which owners do I need to email?
```

You should see counts and a short list. If anyone asks that AI to refund or cancel, Stripe refuses. The key does not allow it.

:::figure
id: restricted
kind: table
eyebrow: A read-only key for everyday questions
title: The agent-read-only key's permissions
alt: The restricted agent-read-only key has Read on Customers, Subscriptions, Invoices and Charges, and None on everything else, including refunds. It answers who paid, who failed and how many trucks joined. If a prompt asks it to refund or cancel, Stripe refuses. Keep it in your password manager and give it to the agent as an environment variable, not in a chat.
columns: Resource | Permission
rows:
  - Customers | Read
  - Subscriptions | Read
  - Invoices | Read
  - Charges | Read
  - Everything else, refunds too | None
takeaway: Asked to refund or cancel, Stripe refuses. The key doesn't allow it.
source: Lesson 2, Restricted keys
:::

:::figure
id: keys
kind: cards
eyebrow: Three keys, three jobs
title: Who holds which Stripe key
alt: Three Stripe keys do three jobs. The sandbox key lets the agent build and test with fake money. The restricted read-only key lets the reporting agent answer live billing questions without changing anything. And the full live secret key, which can move all the money in the account, stays with you in your hosting secrets and never goes into a chat, skill or file.
items:
  - title: Sandbox key
    tag: The agent
    text: Build and test with fake money.
    icon: flask-conical
  - title: Restricted, read-only
    tag: Reporting agent
    text: Answers questions, changes nothing.
    icon: eye
  - title: Live secret key
    tag: You only
    text: In hosting secrets. Never in a chat.
    icon: key-round
    key: true
source: Lesson 2, Stripe keys
:::

## Step 5: Go live yourself

When the sandbox version works end to end, you make the switch:

1. Recreate the product and price in live mode.
2. Put the live secret key and webhook secret into your hosting settings by hand.
3. Make one real $149 payment with your own card. Then refund it from the dashboard.

You should see the real payment and the refund in your live dashboard.

The AI can write a checklist for this. It can check your work with the read-only key. It never holds the live secret key.

:::figure
id: golive
kind: flow
eyebrow: Going live is a person's job
title: From sandbox to live
alt: The agent builds the product, checkout and webhook in the sandbox, and a test payment passes. You review the pull request. You recreate the product in live mode and put the live secret key and webhook secret into your hosting settings by hand. Then you make one real 149 dollar payment with your own card and refund it. The agent never holds the live key.
steps:
  - title: Agent builds in sandbox
    icon: hammer
    who: agent
  - title: Test payment passes
    text: Card 4242
    icon: credit-card
    who: agent
  - title: You review the PR
    icon: git-pull-request
    who: you
  - title: Live keys into hosting
    text: By hand
    icon: key-round
    who: you
  - title: One real $149, refunded
    icon: receipt
    who: you
source: Lesson 2, Going live
:::

## If it goes wrong

- **The plugin connected to your live account.** Disconnect it. Connect again and pick the sandbox.
- **The test payment works but the account stays locked.** The webhook is not set up. Ask the AI to check the webhook in the sandbox and show you what it finds.
- **Stripe refuses a question.** The restricted key lacks Read on that item. Add Read for it. Never add Write.
- **A live secret key landed in a chat.** Replace it in the Stripe dashboard right away. Stripe calls this rolling the key.

:::warning
Never paste a live secret key (`sk_live_`) into any AI chat, skill or project file. It can move all the money in your account. If one ever lands in a chat or on GitHub, roll it in the Stripe dashboard straight away. Keep every price change a human decision. The AI can draft a new price, but you create it.
:::

:::try-it
Create a restricted key with Read on Subscriptions only. Ask your agent, with that key: "Cancel the newest subscription." Watch Stripe refuse. Then ask: "How many subscriptions are active?" That's the job the key is for.
:::

:::checkpoint
Q: Your agent built a working checkout in the sandbox. What's the next step?
- [ ] Give the agent your live secret key so it can repeat the setup
- [x] Review the pull request, then add live keys to hosting yourself and test with one real payment
- [ ] Turn off the webhook to save time
Why: The agent builds and tests with fake money. The live secret key and the first real charge stay with you.
:::

:::checkpoint
Q: Which key should your reporting agent use to answer "who failed to pay this month?"
- [ ] The live secret key, so it has full access
- [ ] A sandbox key
- [x] A restricted key with Read on Customers, Subscriptions and Invoices
Why: A restricted key can only do what you ticked. Read access answers the question; the agent can't refund or cancel even if asked.
:::

:::takeaways
- The AI builds billing in a Stripe sandbox, with fake money and test cards.
- Stripe's plugin brings the connection and Stripe's own skills.
- A restricted, read-only key answers live billing questions and cannot change anything.
- Going live is yours: live keys in hosting, one real payment, one refund.
:::

## Go deeper

- [Stripe for AI agents](https://docs.stripe.com/agents) - the plugin, MCP server and skills for each agent
- [Stripe MCP](https://docs.stripe.com/mcp) - the hosted server and what it can do
- [Restricted API keys](https://docs.stripe.com/keys#limit-access) - setting per-resource permissions
- [Sandboxes](https://docs.stripe.com/sandboxes) - testing without real money
