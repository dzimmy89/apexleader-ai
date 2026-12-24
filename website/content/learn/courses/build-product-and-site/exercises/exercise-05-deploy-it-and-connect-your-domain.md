---
module: 1
lesson_number: 5
course: build-product-and-site
template: v3
---

# Exercise 5: Put Your Landing Page Live on Your Own Domain

:::key-concept
At the end your landing page is live at your own web address, with the padlock showing in the browser. Each change you approve on GitHub updates it.
:::

**Time:** 40 minutes · **You'll need:** your GitHub project from Exercise 4, a web address you own (or buy one now), the login for the company you bought it from, with two-factor authentication on · **Builds on:** Lesson 5

:::figure
id: start
kind: compare
eyebrow: Exercise 5 · 40 minutes, plus DNS wait time
title: Where you start, and what you'll have
alt: You start with a GitHub repository and a domain you own. You finish with the landing page loading at your domain over HTTPS with the padlock, www and the bare domain both working with one redirecting, http redirecting to https with no mixed content, RUNBOOK.md listing DNS records before and after, and a merged pull request updating the live site on its own.
before:
  label: Where you start
  title: A repo and a domain
  items:
    - The repo from Exercise 4
    - Registrar login, two-factor on
after:
  label: What you'll have
  title: Live on your domain
  items:
    - HTTPS with the padlock
    - www and bare domain both work
    - DNS before and after in RUNBOOK.md
    - Merge equals publish
source: Exercise 5
:::

## Warm-up

:::checkpoint
Q: The host's dashboard shows a CNAME value for www that's different from one you saw in a blog post. Which do you use?
- [ ] The blog post's value, since it's been tested by others
- [x] The value shown in your host's dashboard for your project
- [ ] Both, as two separate CNAME records
Why: Hosts change their values and some give each project its own. The dashboard is the source of truth, and duplicate records break HTTPS.
:::

## Steps

1. **Copy your current settings.** Log in where you bought your address. Open the DNS page. DNS is the set of records that say where your address points. Copy every record (type, name, value) into `RUNBOOK.md` under "DNS before launch". Change nothing yet.

2. **Publish to the free address.** On GitHub, open your project's **Settings**, then **Pages**. Publish from the branch `main` and the root folder. Save.

    You should see an address like `https://<username>.github.io/<repo>/` after a minute or two.

3. **Test it.** Open that address on your phone. Tap every link. Fix problems through a pull request.

4. **Tell GitHub your address.** On your GitHub profile, open **Settings**, **Pages**, **Add a domain**. Add the TXT record GitHub shows at the company that holds your address. Then in the project, open **Settings**, **Pages**, enter your address under Custom domain and save.

5. **Add the records.** At the company that holds your address, copy these exactly:
    - four A records on `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
    - one CNAME record for `www` pointing to `<username>.github.io`
    - remove any default "parking" records on `@`

6. **Write down what you changed.** Add each change to RUNBOOK.md under "DNS after launch".

7. **Turn on the padlock.** Wait for GitHub's check to pass. It takes minutes to hours. Then tick **Enforce HTTPS**.

    You should see your site at your own address with a padlock.

8. **Run the launch check.** Ask your builder, or do it yourself:

    ```text
    Check https://[yourdomain.com] and https://www.[yourdomain.com].
    For each: valid HTTPS certificate? Does http:// redirect to https://?
    Does one version redirect to the other? Do all links work?
    Any mixed content (assets loaded over http://)?
    Does the social share preview show /images/og.png? Report pass or fail for each.
    ```

9. **Prove the pipeline.** Have your builder change one word through a pull request. Merge it.

    You should see the live site update within a few minutes.

:::figure
id: route
kind: flow
eyebrow: Exercise 5 · route map
title: From DNS snapshot to a live merge
alt: Snapshot your current DNS records in RUNBOOK.md before changing anything. Choose a host, GitHub Pages by default. Deploy to the free address and click every link. Add the domain at the host first, then add the exact DNS records at your registrar. Turn on HTTPS once checks pass. Run the launch check. Then prove the pipeline with a one-word change merged by pull request.
steps:
  - title: Snapshot DNS
    text: Your undo button
    who: you
  - title: Host, free address
    who: you
  - title: Domain at the host first
    who: you
  - title: DNS records, then HTTPS
    text: Minutes to hours
    who: you
  - title: Launch check
    who: agent
  - title: One-word change, merged
    who: you
source: Exercise 5, steps 1 to 8
:::

## If you get stuck

- **The padlock never appears.** Look for leftover old records on `@`. Remove them. Then remove and re-add the custom domain on GitHub.
- **Your email stopped working.** You removed a mail record. Put back the MX records from "DNS before launch".
- **You use another host.** Lesson 5 names the others. Use the exact records their dashboard shows, not these.

## Done when

- [ ] Your landing page loads at https://yourdomain.com with a valid certificate (padlock showing)
- [ ] The www and bare versions both work and one redirects to the other
- [ ] http:// redirects to https:// and there's no mixed content
- [ ] RUNBOOK.md lists your DNS records before and after launch
- [ ] A merged pull request updated the live site without you touching the host

:::coached
**For 1-on-1 coaching clients.** Launch it like a business, not a hobby.

1. Lock down the domain: auto-renew on, registrar lock on, renewal date and payment card noted in RUNBOOK.md, and a second person (or your password manager's emergency access) able to recover the account.
2. Add the records your email service needs (SPF, DKIM, DMARC, usually TXT records your email provider gives you) so mail from your domain isn't marked as spam, and test by sending to a Gmail and an Outlook address.
3. Set up a simple uptime check (many hosts and free services offer one) that emails you if the site goes down.

**Bring to your session:** your live URL, RUNBOOK.md, a screenshot of your DNS records, and the results of your launch check.

**Your coach will:**
- Review your DNS records line by line for leftovers and risks
- Test the site live on several devices with you
- Agree the launch announcement and who it goes to (you send it, not an agent)
:::

:::figure
id: result
kind: table
eyebrow: What step 1 and step 5 record
title: RUNBOOK.md, DNS before and after
alt: A sample RUNBOOK.md entry for a GitHub Pages launch. Before launch, the bare domain had the registrar's parked A record and www pointed at a parking page. After launch, the bare domain has GitHub's four A records, www is a CNAME to the github.io address, and the GitHub verification TXT record stays in place.
columns: Record | Before launch | After launch
rows:
  - '@ A | Registrar parking | GitHub''s four A records'
  - www CNAME | Parking page | your-username.github.io
  - TXT | None | GitHub verification, kept
takeaway: The before column is your undo button.
source: Exercise 5, sample RUNBOOK.md
:::

A patio builder whose email is on the same address should take extra care in step 1. The mail records must stay as they are.
