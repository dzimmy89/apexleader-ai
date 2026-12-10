---
module: 1
lesson_number: 0
course: agent-build-line
template: v3
checked: 2026-12
needs: build-product-and-site/0
pairs: ai-accounting/3, github-for-founders/2
---

# Lesson 0: Databases, Payments and Preview Links, Explained

:::key-concept
A simple website shows pages. A working business site also remembers things, takes money and lets you look at a change before the public does. Those three jobs are done by a database, a payment service and a preview link. This lesson explains each in plain words, so you can decide if you need them.
:::

:::figure
id: map
kind: lessonmap
eyebrow: The Agent Build Line · Starter lesson · before Lesson 1
title: From a brochure site to knowing what a working site needs
alt: You start with a site that only shows pages. The lesson explains three things a working site adds, which are a database that remembers, a payment service that takes money safely, and a preview link that lets you look before a change goes live. You finish knowing which of the three your business needs now.
start:
  title: A brochure site
  text: Pages, a phone number and a contact form.
steps:
  - title: A database
    text: So the site remembers leads, bookings and orders
  - title: A payment service
    text: So customers can pay online, safely
  - title: A preview link
    text: So you look before the public does
end:
  big: You know what you need
  text: Most owners need one of the three first.
source: The Agent Build Line, Lesson 0
:::

## What you'll be able to do

- Explain a database, a payment service and a preview link
- Say what each one would do for your business
- Know the one safety rule for each
- Decide which, if any, you need now

## Before you start

You need about 10 minutes. Nothing to pay or install. It helps to have read What a Website Is Made Of, the starter lesson in Build the Product and the Site.

This course is marked **Advanced**. This starter lesson is not. Read it to see whether the rest is for you.

## A database: the site's memory

A plain page forgets everything. Someone fills in your form, an email goes out, and the site keeps no record.

A **database** is an organised store of records, like a big spreadsheet the website can read and write by itself.

With one, your site can:

- Keep every lead in a list, with a stage and a date
- Show a customer their booking or their order
- Let you sign in and see everything in one place

**The safety rule:** keep a copy. Good database services back up every day. Check that yours does before you put real customers in it.

## A payment service: the till

You should never handle card numbers yourself. A **payment service** does it for you. Stripe is the best known. Square and PayPal are others.

How it works:

1. Your site sends the customer to a payment page run by the service.
2. They type their card details there, not on your site.
3. The service takes its fee, usually about 3 percent, and sends the rest to your bank in a day or two.

With one, your site can take a deposit to book a job, send an invoice with a Pay button, or charge a monthly fee.

**The safety rule:** practise in test mode first. Every payment service has a pretend version where no real money moves. Nothing goes live until you have watched a test payment work.

## A preview link: look before it's live

When Claude changes your site, you want to see the change before your customers do.

A **preview link** is a private, temporary copy of your site with the change in it. You open it on your phone, look around, and only then say yes.

**The safety rule:** nothing goes live without your yes. The preview is where you say it.

:::figure
id: three
kind: table
eyebrow: Three jobs a working site adds
title: What each one does, and its one safety rule
alt: Three things in a table. A database is the site's memory for leads, bookings and orders, and you check it is backed up daily. A payment service is the till for deposits and invoices, and you practise in test mode first. A preview link is a private look at a change, and nothing goes live without your yes.
columns:
  - What
  - Think of it as
  - Use it for
  - Safety rule
rows:
  - - Database
    - The site's memory
    - Leads, bookings, orders
    - Check it is backed up daily
  - - Payment service
    - The till
    - Deposits, invoices, monthly fees
    - Practise in test mode first
  - - Preview link
    - A private look
    - Checking a change on your phone
    - Nothing live without your yes
source: The Agent Build Line, Lesson 0
:::

## Which do you need?

- **You want leads to stop getting lost.** A database, so the form saves each one. Until then, the spreadsheet from the AI Sales starter lesson does the job.
- **You want deposits or online invoices.** A payment service. You can start with its own invoices and pay links, with no website work at all.
- **Someone is changing your site.** A preview link, always. It costs nothing with the setup used in these courses.

A food truck bookkeeper charging $149 a month needs the payment service first. A contractor who loses track of quote requests needs the database first.

## If it goes wrong

- **It all sounds like too much.** Then you don't need it yet. A brochure site, a spreadsheet and invoices by email run plenty of good businesses.
- **A builder says you need all three now.** Ask what problem each one fixes for you this month. If they can't say, wait.
- **You are nervous about taking cards.** You never see or store the card. The payment service does. That is the point of using one.
- **You don't know if your site has these already.** Ask whoever built it: "Does my form save to a database? Is there a preview before changes go live?"

:::checkpoint
Q: You want customers to pay a deposit online. What is the safe first step?
- [ ] Add a form to your site that asks for the card number
- [x] Set up a payment service and practise with a test payment before real money moves
- [ ] Ask customers to email their card details
Why: Card details should only ever be typed into the payment service's own page. Test mode lets you watch it work with no real money.
:::

:::takeaways
- A database is the site's memory. Check it is backed up
- A payment service is the till. You never touch the card number
- A preview link lets you look before a change is live
- Pick the one that fixes this month's problem, or none yet
:::
