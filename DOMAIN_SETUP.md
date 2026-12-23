# Connect pinpointstrategics.com — HighLevel DNS to GitHub Pages

**Website host:** GitHub Pages  
**DNS manager:** GoHighLevel (as confirmed by the domain owner)  
**Preferred public URL:** https://pinpointstrategics.com  
**Repository:** https://github.com/jstopper-png/pinpoint-strategics-website

## Status

- [x] GitHub Pages static website and main branch are in place.
- [x] Root `CNAME` file in this repository is set to `pinpointstrategics.com`.
- [ ] In GitHub **Settings → Pages**, save **Custom domain** = `pinpointstrategics.com` (confirm it is visible in that field).
- [ ] Enter the DNS records below in the **purchased-domain DNS manager in HighLevel**.
- [ ] Wait for DNS check and certificate and turn on **Enforce HTTPS**.
- [ ] Confirm root and www resolve and all pages/forms load.

The GitHub repository can be changed from ChatGPT's GitHub connection, **but the HighLevel DNS account is not connected to this chat**. The A/CNAME DNS records must be saved in HighLevel by someone with access. Please do not assume the domain is already live based on this checklist.

## 1. Save domain inside GitHub Pages first

1. Visit https://github.com/jstopper-png/pinpoint-strategics-website/settings/pages.
2. Check **Build and deployment** is **Deploy from a branch**, with `main` and `/(root)`.
3. Under **Custom domain**, enter `pinpointstrategics.com` (without `https://`) and click **Save**.
4. Confirm the root `CNAME` file says only `pinpointstrategics.com`.
5. If GitHub offers domain ownership verification, use its exact TXT verification value at the DNS manager (recommended).

## 2. In HighLevel, open Purchased Domains DNS settings

1. Log into the **Pinpoint Strategics sub-account** where you manage/purchased the domain.
2. Open **Settings → Domains → Purchased Domains**.
3. Find **pinpointstrategics.com** and select **Configure** or **Manage**.
4. Choose **Add Record / Manage DNS records**. Do **not** select **Connect this domain → Website**: that connects it to a **HighLevel-hosted website**, whereas this website is hosted on **GitHub Pages**.
5. Copy or screenshot the full existing DNS zone before modifying anything, especially mail and verification records.

If `pinpointstrategics.com` is absent from Purchased Domains, the actual DNS may be managed at the registrar/nameserver provider even if the domain is linked inside HighLevel. Confirm the authoritative DNS manager before editing records. The table below remains the GitHub target values.

## 3. Set the GitHub Pages website DNS records

| Type | Name / Host | Value / Target | Notes |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | GitHub Pages apex server |
| A | @ | 185.199.109.153 | GitHub Pages apex server |
| A | @ | 185.199.110.153 | GitHub Pages apex server |
| A | @ | 185.199.111.153 | GitHub Pages apex server |
| CNAME | www | jstopper-png.github.io | No URL scheme, slash or repository name |

Use a reasonable TTL such as 3600 seconds if a value is required. HighLevel may use an empty Name field or `@` for the apex; follow the UI's host syntax.

**Important:** GitHub explicitly supports **four A records for the same `@` host**. While HighLevel warns that multiple conflicting apex A records can break HighLevel-hosted sites, **these four matching GitHub Pages destinations are intentional**. Remove only *other conflicting* `@` A records, `@` AAAA records pointed at non-GitHub servers, or `www` CNAME/A records serving an old website. Do not add both a `www` A and `www` CNAME. Preserve all MX, SPF, DKIM, DMARC, TXT, mail-sending and verification records.

Do not copy a website-target CNAME or A record provided for HighLevel Sites. The main site is hosted by GitHub Pages and HighLevel is used only for DNS management and CRM.

## 4. Check GitHub Pages, HTTPS and redirects

1. Open https://github.com/jstopper-png/pinpoint-strategics-website/settings/pages and let GitHub complete its **DNS check**.
2. After the certificate is ready, enable **Enforce HTTPS**.
3. Test:
   - https://pinpointstrategics.com
   - https://www.pinpointstrategics.com (should redirect to the apex hostname)
   - https://pinpointstrategics.com/about.html
   - https://pinpointstrategics.com/contact.html
4. Check browser security lock, navigation, mobile layouts, images and contact form after the HighLevel form is set up.
5. DNS propagation and certificate provisioning can take up to 24 hours. Do not continuously remove and recreate records while the checks are in progress.

## 5. Troubleshooting

- **404 / wrong website:** Verify that **Custom domain** in GitHub Pages matches exactly and that HighLevel DNS has no conflicting old website IPs.
- **www not working:** Verify `www` is a CNAME to `jstopper-png.github.io` (no path).
- **HTTPS not available:** Check root A records and any stale AAAA / CNAME records; let the certificate issue.
- **Email stops working:** Restore the previous MX/TXT/CNAME email records and recheck DNS; website A records should not require changing email records.
- **HighLevel still shows an older site:** A HighLevel website/domain mapping or old DNS destination may still be active; do not use `Connect this domain` for the GitHub site.
- **GitHub Pages preview redirects before DNS is configured:** Once GitHub's custom domain is set, old `github.io` links may redirect to the custom domain. Complete DNS first, or temporarily remove the custom domain in GitHub Pages if you need to use only the GitHub preview URL.

## Sources (official)

- HighLevel: https://help.gohighlevel.com/support/solutions/articles/155000004674
- GitHub Pages: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- GitHub HTTPS: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
