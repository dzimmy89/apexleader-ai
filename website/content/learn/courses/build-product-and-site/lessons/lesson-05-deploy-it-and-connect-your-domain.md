---
module: 1
lesson_number: 5
course: build-product-and-site
template: v3
checked: 2026-12
needs: build-product-and-site/4
pairs: github-for-founders/3, get-found/3
---

# Lesson 5: Deploy It and Connect Your Domain

:::key-concept
To deploy a site is to put it online. A host is a company whose computers show your site to the world. It takes the `main` branch of your GitHub repo and publishes it again each time you merge. A few records at the company where you bought your domain point your web address at that host. Set it up once, and publishing becomes "merge the pull request".
:::

:::figure
id: map
kind: lessonmap
eyebrow: Build the Product and the Site · Lesson 5 of 8
title: From a draft on your laptop to your domain with the padlock
alt: A page on your laptop is a draft, a page on your own domain with HTTPS is a business. The lesson picks a host, GitHub Pages, Netlify, Vercel or Cloudflare Pages, publishes from GitHub so every merge goes live, explains DNS records in plain English, connects your domain in the safe order, and checks HTTPS and every link. Then publishing is merging a pull request.
start:
  title: A laptop draft
  text: Nobody can see it.
steps:
  - title: Pick a host
    text: Publishes main
  - title: DNS in plain English
    text: A, CNAME, TXT, NS
  - title: Domain, then HTTPS
    text: In the safe order
end:
  big: Live
  text: Publishing becomes "merge the pull request."
source: Build the Product and the Site, Lesson 5
:::

## What you'll be able to do

- Pick a host that suits a beginner
- Publish your landing page from GitHub, so every merge goes live
- Read and add the records that connect your own domain
- Get the padlock working and check the site is really live

## Before you start

You need:

- Your site in a GitHub repo, from Lesson 4
- A domain you own, and the login for the company you bought it from
- About 40 minutes of work. Then you may wait up to a day for the web to catch up.

## Why this matters

A page on your laptop is a draft. A page at `yourbusiness.com` with the padlock in the browser is a business. You can put it on a card, in your email sign-off and on your truck.

This is the step where owners most often get stuck. The records look like a foreign language. They are not hard. There are four kinds, and the host tells you just what to type.

## Pick a host

All four of these are good for a simple landing page. Each has a free starting plan and gives you the padlock at no extra cost.

| Host | Best when | How it publishes | Shows each change before it goes live |
|---|---|---|---|
| GitHub Pages | You want the fewest accounts | From the `main` branch | Not built in |
| Netlify | You want simple setup and extras such as forms | Connect the repo; every merge publishes | Yes |
| Vercel | You may build something bigger later | Connect the repo; every merge publishes | Yes |
| Cloudflare Pages | Your domain is with Cloudflare | Connect the repo | Yes |

Check two things before you choose, since they change: the limits of the free plan, and whether the free plan allows business use.

This lesson uses **GitHub Pages**. It has the fewest moving parts. You can move later in an afternoon, since your files live on GitHub and not at the host.

:::figure
id: hosts
kind: table
eyebrow: Pick a host
title: Four good free starting hosts for a static page
alt: All four hosts suit a static landing page, start free and include HTTPS. GitHub Pages needs the fewest accounts but has no pull request previews. Netlify adds simple connect-and-deploy, forms and a preview link per pull request. Vercel suits a later move to Next.js, with previews. Cloudflare Pages fits if your domain is on Cloudflare DNS, with previews. Check each free tier's commercial-use terms.
columns: Host | Best when | PR previews
rows:
  - GitHub Pages | Fewest accounts | no
  - Netlify | Simple connect, built-in forms | yes
  - Vercel | Next.js later | yes
  - Cloudflare Pages | Domain on Cloudflare DNS | yes
takeaway: You can move hosts in an afternoon. The code lives in GitHub.
source: Lesson 5, Pick a host
:::

## Step 1: Publish from GitHub

1. Open your repo on github.com. On the Free plan, Pages needs a public repo. To change it, go to **Settings**, scroll to the Danger Zone and change the visibility.
2. Click **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Pick `main` and the root folder. Click **Save**.
4. Wait two minutes. Refresh.

You should see "Your site is live at" and a link that ends in `github.io`.

5. Open that link on your phone. Tap every link and button.

Fix anything broken through a pull request. Merge it. You should see the live site update in a minute or two.

## Step 2: Learn the four records

The company where you bought your domain is called a registrar. It keeps a phone book for your domain. The phone book is called DNS. Each line is a record.

| Record | What it does | How you use it here |
|---|---|---|
| A | Points a name at a computer's number | Your bare domain, `rollingledger.com` |
| CNAME | Points a name at another name | `www.rollingledger.com` points to your host |
| TXT | Holds a line of text that proves you own the domain | GitHub's ownership check |
| NS | Says which company keeps the phone book | Only if a host asks you to move it |

In the forms, the `@` sign means the bare domain. Changes can take minutes or a full day to spread.

:::figure
id: dns
kind: cards
eyebrow: DNS in plain English
title: Four records in your domain's phone book
alt: Your registrar runs a phone book for your domain. An A or AAAA record points the bare domain at a server's IP address. A CNAME points one name at another, like www to your host. A TXT record proves you own the domain. NS records say which company runs the phone book, changed only if a host asks.
items:
  - title: A / AAAA
    tag: The bare domain
    text: A name to an IP address.
    icon: map-pin
  - title: CNAME
    tag: www
    text: A name to another name.
    icon: link
  - title: TXT
    tag: Verification
    text: Proves you own the domain.
    icon: badge-check
  - title: NS
    tag: Rarely
    text: Who runs the phone book.
    icon: book
takeaway: The @ symbol means the bare domain. Changes can take up to 24 hours.
source: Lesson 5, DNS in plain English
:::

## Step 3: Connect your domain

The safe order is: **add the domain at the host first, then change the records.** GitHub warns that doing it the other way round can let someone else claim your domain.

1. On GitHub, click your picture, then **Settings**, then **Pages**, then **Add a domain**. GitHub shows you a TXT record.
2. In a second tab, sign in to your registrar. Open the DNS page for your domain. Add that TXT record. Leave it there for good.
3. Back in your repo, click **Settings**, then **Pages**. Type your domain under **Custom domain**. Click **Save**.
4. At your registrar, add four A records for `@`, one for each of these numbers:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

5. Delete any old "parked" record for `@` that the registrar put there.
6. Add one CNAME record. The name is `www`. The value is your GitHub user name followed by `.github.io`.
7. Wait. Then go back to **Settings**, **Pages** and tick **Enforce HTTPS**. The box can take up to a day to become clickable.

You should see your site at your own domain, with a padlock.

Using another host? Add the domain in its settings and copy the records it shows you. Do not copy numbers from a blog post.

:::figure
id: order
kind: flow
eyebrow: Connect your domain, GitHub Pages
title: Add the domain at the host first, then change DNS
alt: Verify the domain on your GitHub account with a TXT record you keep in place. Add the custom domain in the repo's Pages settings. Then at your registrar add four A records for the bare domain and a CNAME for www pointing at your github.io address, removing parked records. Finally tick Enforce HTTPS once it's available. Pointing DNS first can let someone else claim your domain.
steps:
  - title: Verify with a TXT record
    text: Keep it afterward
    icon: badge-check
    who: you
  - title: Add the custom domain
    text: Repo Settings, Pages
    icon: globe
    who: you
  - title: A records and www CNAME
    text: At your registrar
    icon: list
    who: you
  - title: Enforce HTTPS
    text: Up to 24 hours
    icon: lock
    who: you
takeaway: DNS first can let someone else claim your domain.
source: Lesson 5, GitHub Pages docs
:::

## Step 4: Check it is live

The padlock is free. GitHub sets it up once your records are right. You do not buy or install anything.

Ask your AI builder to check:

```text
Check https://rollingledger.com and https://www.rollingledger.com.
For each: does it load over HTTPS with a valid certificate, does http:// redirect
to https://, and does one version redirect to the other?
Load every link on the page and report any that fail.
Check for mixed content (any image, CSS or script loaded over http://).
```

You should see a pass on each line. Then check by hand on your phone with Wi-Fi off.

:::figure
id: live
kind: checklist
eyebrow: The "is it live" check
title: Five checks once DNS is right
alt: Once it's live, check both the bare domain and www load over HTTPS with a valid certificate. Check http redirects to https, and one version redirects to the other. Load every link and report failures. Check for mixed content, anything loaded over http. Do it in a private window and on your phone with Wi-Fi off.
items:
  - status: check
    title: Both addresses over HTTPS
    text: Valid certificate
  - status: check
    title: http redirects to https
  - status: check
    title: www and bare domain redirect
  - status: check
    title: Every link loads
  - status: check
    title: No mixed content
source: Lesson 5, HTTPS and the live check
:::

Next, help people find the site. The Get Found course shows you how to tell Google it exists.

:::warning
Your registrar account controls your domain. That means your website and any email on that domain. Turn on two-factor sign-in, use a password you use nowhere else and turn on auto-renew. Do not give that login to any AI tool. AI can prepare the record changes as a list. You make them, one at a time, and you keep a note of the old values.
:::

:::try-it
Sign in to your registrar and find the DNS page for your domain. Change nothing. Write down every record that is there now: its type, name and value. That note is your undo button.
:::

## If it goes wrong

- **The site does not show at your domain yet.** Wait. Records can take a day to spread.
- **Enforce HTTPS stays grey.** A stray old record is the usual cause. Delete it. Then remove your custom domain in Pages and add it again.
- **Your email stopped working.** You deleted a record called MX. Put it back from your note.
- **The page loads but looks unstyled.** Ask your builder: "The live site has no styles. Check the file paths and fix them in a pull request."
- **You are not sure which record to delete.** Do not guess. Paste your list to Claude and ask which ones point `@` somewhere else.

:::checkpoint
Q: You're moving your domain to GitHub Pages. In which order should you work?
- [ ] Add the A records at the registrar, wait a day, then add the domain in GitHub
- [x] Verify the domain in GitHub, add it under Settings, Pages, then add the DNS records, then enforce HTTPS
- [ ] Enforce HTTPS first, then add DNS records
Why: Adding the domain at the host first stops someone else from claiming it. The padlock can only be set up once the records point at the host.
:::

:::takeaways
- A host publishes `main` from GitHub. Publishing becomes "merge the pull request".
- GitHub Pages is the simplest start. The others also show each change before it goes live.
- Learn A, CNAME, TXT and NS. Add the domain at the host first, then change the records.
- The padlock is free once the records are right. Lock down your registrar account.
:::

## Go deeper

- [About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages) - which plans publish from public and private repositories
- [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) - the records and the takeover warning
- [Verifying your custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) - the TXT record that protects your domain
- [Securing your GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) - Enforce HTTPS and fixing padlock problems
- [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/platform/custom-domains/) - setup if your domain is with Cloudflare
