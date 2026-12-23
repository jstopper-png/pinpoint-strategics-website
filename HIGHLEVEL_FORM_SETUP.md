# Pinpoint Strategics | GoHighLevel website contact form

## Integration status

- [x] GoHighLevel form created by business owner: **Pinpoint Strategics | Website Contact**
- [x] Exact iframe embedded into `contact.html` on GitHub
- [x] Form ID: `cr6qSQZTqcHKjbKLvGfC`
- [x] Official HighLevel resizing script added: `https://link.msgsndr.com/js/form_embed.js`
- [x] Frame layout metadata, consent metadata and advertised height (`1126`) retained
- [x] Old inactive HTML contact form removed from the visible Contact page
- [ ] Confirm GitHub Pages deployment has completed
- [ ] Test submitting the published form through the custom-domain Contact page
- [ ] Verify a test record arrives in HighLevel > Sites > Forms > Submissions and Contacts
- [ ] Verify internal notification workflow sends to the correct recipient
- [ ] Review appearance and scroll behavior at desktop and mobile sizes

## Live form setup

The embedded form URL is:

`https://link.msgsndr.com/widget/form/cr6qSQZTqcHKjbKLvGfC`

On the GitHub website it appears at:

- `https://pinpointstrategics.com/contact.html` once DNS and HTTPS are working
- Or the GitHub Pages preview domain if the custom domain has not propagated yet

The full form code supplied by the owner is embedded directly in `contact.html`, with its HighLevel companion JavaScript. The same URL is recorded in `assets/js/site-config.js` as documentation.

### How to test the integration

1. Open **Contact Us** on the public website.
2. Confirm that the embedded HighLevel form is visible and is not cut off. The frame starts at 1126px high; HighLevel's embed script can resize it.
3. Send a test message using a real email address and a clear test marker in the message.
4. Open HighLevel sub-account > **Sites > Forms > Submissions**. Locate the test submission from this form.
5. Open **Contacts** to confirm contact creation or update.
6. If an internal workflow exists, confirm the email/notification arrives at the desired inbox.
7. Repeat briefly on a phone. Check fields, required consent, submit button and success message. If height or margins look wrong, update CSS and re-test.

**Important:** The contact-form HTML and JavaScript are installed. A successful submission, CRM receipt, and notification have **not** yet been independently verified.

### If notifications are not set up

1. HighLevel > **Automation > Workflows > Create Workflow**.
2. Add trigger **Form Submitted**, filtered to **Pinpoint Strategics | Website Contact**.
3. Optionally tag contacts `pinpoint-website-inquiry`.
4. Add **Internal Notification** for the real business inbox or HighLevel team member.
5. Publish workflow and send a second test.

### Handling sensitive information

Use this public contact form for general inquiries, not classified information, controlled technical data, or sensitive government records. Do not store API secrets in GitHub.

### Future form changes

If you change the form in HighLevel, update the exact iframe ID/src, all `data-form-id` and `data-layout-iframe-id` values in `contact.html`. If you replace it with a different form, also update `highLevelFormUrl` in `assets/js/site-config.js`.

Reference: https://help.gohighlevel.com/support/solutions/articles/155000009336-integrate-tab-in-highlevel-s-form-survey-quizzes
