# Pinpoint Strategics | GitHub Pages website

A responsive static website with **Home**, **About Us**, and **Contact Us**, hosted in GitHub Pages with the navy-and-gold Pinpoint Strategics identity.

## Website links

- Repository: https://github.com/jstopper-png/pinpoint-strategics-website
- GitHub Pages preview: https://jstopper-png.github.io/pinpoint-strategics-website/
- Intended custom domain: https://pinpointstrategics.com (DNS and GitHub Pages custom domain must be configured before use)

## Connect GoHighLevel lead capture

The site's Contact Us page supports a HighLevel-hosted form in an inline iframe, so inquiries can become contacts in your HighLevel CRM.

1. In your **HighLevel sub-account**, open **Sites > Forms > Create New Form**.
2. Add Name, Email, Organization, Inquiry Type, Message, and permission-to-contact fields.
3. Set notifications and test submissions.
4. Open **Integrate > Embed > Standard > Embed code**.
5. Copy the `src` URL from the generated iframe code. It should use HTTPS and contain `/widget/form/<form-id>`.
6. Open `assets/js/site-config.js` and set `highLevelFormUrl` to that URL, commit the change.
7. Test a submission on the published site and verify that it appears under HighLevel **Sites > Forms > Submissions** (and CRM Contacts).

Read **HIGHLEVEL_FORM_SETUP.md** for the complete instructions. The supplied HighLevel form `cr6qSQZTqcHKjbKLvGfC` is now embedded directly in `contact.html` with the official HighLevel resizing script. Test a real submission and confirm CRM receipt and internal notifications.

## Connect pinpointstrategics.com

Read **DOMAIN_SETUP.md** before making changes. Configure the domain under **Repository Settings > Pages > Custom domain** and then update DNS at your DNS provider. Preserve MX/TXT records used for email. A `CNAME` file is created by GitHub when you save the custom domain in Pages settings.

## Files

- `index.html`: Home
- `about.html`: About Us
- `contact.html`: Contact Us
- `assets/css/styles.css`: layout and responsive styles
- `assets/img/`: original illustrations
- `assets/logos/`: editable SVG logos
- `assets/js/site-config.js`: form and contact settings
- `assets/js/site.js`: site behavior, mobile navigation, contact form embed

## Launch checklist

- [ ] Verify company descriptions and proposed industries
- [ ] Connect the HighLevel form and verify submissions/notifications
- [ ] Set the domain in GitHub Pages and correctly configure DNS
- [ ] Enable HTTPS after GitHub provisions the certificate
- [ ] Confirm business email, phone and contact display preferences
- [ ] Test all three pages on desktop and mobile
- [ ] Check the public contact form for required fields and spam prevention
- [ ] Verify no claims of federal endorsement, certifications or past performance that cannot be supported

**No secrets or API keys are needed in this public static repository. Do not add HighLevel private keys here.**
