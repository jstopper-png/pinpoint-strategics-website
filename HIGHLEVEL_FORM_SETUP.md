# Set up the Pinpoint Strategics HighLevel lead-capture form

## Status

- [x] GitHub Contact Us page contains an inline HighLevel form mounting area.
- [x] Form loader code supports a secure HighLevel `/widget/form/<form-id>` URL.
- [ ] Form needs to be **created in the Pinpoint Strategics HighLevel sub-account**.
- [ ] Embed URL needs to be added to `assets/js/site-config.js`.
- [ ] HighLevel notifications, CRM tagging, form submission and mobile appearance must be tested.

**The HighLevel account is not accessible from the tools in this conversation**, so a valid form ID, sender address, or connected workflow cannot be created or guessed.

## 1. Build the real form in HighLevel

1. Open **Sites → Forms → Create New Form** in the Pinpoint Strategics sub-account. If your interface shows **Forms → Builder**, use that.
2. Name it **Pinpoint Strategics | Website Contact**.
3. Fields:
   - **Full Name**: Required; maps to contact name.
   - **Email**: Required; maps to contact email.
   - **Organization / Company**: Optional.
   - **Inquiry Type**: Required dropdown with Government agency, Prime contractor / teaming, Subcontractor partnership, General inquiry.
   - **Message / Requirements**: Required, multiline.
   - **Permission to contact**: Required checkbox using wording such as "I agree to be contacted about this inquiry."
4. Add a note: **Please do not send classified, export-controlled, sensitive government, or protected personal information.**
5. Style the form using Navy `#0B2340`, Gold `#B59154`, white background and dark charcoal text; use clear field labels and an accessible button.
6. Use a short confirmation like **Thank you. We received your inquiry and will review it.** Do not promise a response deadline unless you commit to one.
7. Save the form.

## 2. Set up inquiry tracking and notifications

1. In HighLevel, open **Automation → Workflows → Create Workflow**.
2. Trigger: **Form Submitted**, filtered to **Pinpoint Strategics | Website Contact**.
3. Action: tag the contact `pinpoint-website-inquiry`.
4. Action: **Internal Notification** to your actual designated company inbox or team member.
5. Optional: branch by Inquiry Type to separate Agency, Prime Teaming and Subcontractor inquiries.
6. Save/publish workflow. Send a test submission in HighLevel and verify it appears in **Sites → Forms → Submissions** and **Contacts**, and the notification goes to the correct recipient.
7. Enable anti-spam controls if offered. Do not add API secrets to GitHub.

## 3. Get the public embed URL

1. Open the saved form and choose **Integrate → Embed**.
2. Choose **Standard** (inline form), not a pop-up or sidebar.
3. Click **Embed code → Copy code**.
4. The returned HTML typically includes a line similar to `<iframe src="https://.../widget/form/FORM_ID" ...>`.
5. Copy only the HTTPS `src` URL (which must include `/widget/form/`). If your new embed includes dynamic resizing or special attributes, copy the **entire embed code** and share it for precise integration.

## 4. Activate on GitHub

1. Open https://github.com/jstopper-png/pinpoint-strategics-website/blob/main/assets/js/site-config.js
2. Edit `highLevelFormUrl: ''` to `highLevelFormUrl: 'https://[your-highlevel-widget-host]/widget/form/[your-form-id]'`.
3. Commit the change to `main`. Do not modify the `contactFormEndpoint` unless setting up a different secure processor.
4. The site will display the HighLevel form **in place of** the disabled static HTML form.
5. Submit from the published site, check CRM Contacts and form submissions, and check internal notification delivery.
6. Test at desktop and phone widths. If the form is cut off or includes a built-in auto-height script, supply the full HighLevel embed code so that sizing can be adjusted accurately.

**No live form can receive inquiries until the form URL is entered and a successful submission is verified.**

## Reference

- https://help.gohighlevel.com/support/solutions/articles/155000004549/
- https://help.gohighlevel.com/support/solutions/articles/155000009336
