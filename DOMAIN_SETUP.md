# Connect pinpointstrategics.com to GitHub Pages

**Target:** https://pinpointstrategics.com  
**Repository:** jstopper-png/pinpoint-strategics-website

The website is currently hosted on GitHub Pages. Adding the custom domain requires **both** GitHub Pages settings and your domain's DNS provider. The code repository does not give us access to DNS; no DNS change has been made by this guide.

## Recommended configuration

Use the root domain **pinpointstrategics.com** as the primary URL, and redirect **www.pinpointstrategics.com** to it using GitHub's built-in redirect behavior.

### 1. Protect and configure your domain in GitHub

1. Open https://github.com/settings/pages and consider verifying the domain you own. GitHub provides a DNS TXT record for domain verification.
2. Open https://github.com/jstopper-png/pinpoint-strategics-website/settings/pages
3. Under **Custom domain**, enter `pinpointstrategics.com` (without `https://`) and select **Save**.
4. GitHub will create a `CNAME` file in the publishing branch when using `Deploy from a branch`.
5. If GitHub reports that the domain is already configured on another repository, resolve that conflict rather than bypassing the warning.

### 2. Update DNS at the domain's DNS provider

Create **four A records** for the root/apex (`@`) that point to GitHub Pages:

| Type | Host / Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | jstopper-png.github.io |

Use a TTL such as 3600 seconds if your provider asks. `www` must point to `jstopper-png.github.io` **not** `jstopper-png.github.io/pinpoint-strategics-website`. If your provider supports ALIAS/ANAME at the apex, follow its recommended configuration rather than creating conflicting records.

**Important:** Keep all MX records and email verification TXT/CNAME records (SPF, DKIM, DMARC, Microsoft 365, Google Workspace, etc.) intact. Remove or replace only conflicting WEBSITE A/AAAA/CNAME records for `@` or `www`. Do not edit nameservers unless you intend to migrate the entire DNS zone. Do not create wildcard (*) records for GitHub Pages.

### 3. Confirm HTTPS and redirects

1. Return to **Settings > Pages**. Verify the custom domain is recognized.
2. Allow time for DNS propagation and the HTTPS certificate; DNS changes can take up to 24 hours.
3. Check **Enforce HTTPS** when available.
4. Visit `https://pinpointstrategics.com`, `https://www.pinpointstrategics.com`, `https://pinpointstrategics.com/about.html`, and `https://pinpointstrategics.com/contact.html`.
5. Confirm that `www` redirects to your preferred apex domain, all assets load, and the lock icon shows a secure connection.

### Safety / rollback

Before changing DNS, take a screenshot or export of the existing DNS zone in case this domain currently hosts another website or business mail. If the current site is important, plan a short cutover. If GitHub's DNS check fails, do not delete unrelated mail records.

Official source: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
