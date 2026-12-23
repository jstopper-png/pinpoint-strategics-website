# Pinpoint Strategics contact form | HighLevel CRM integration

The Contact Us page is a GitHub-hosted HTML site. It cannot receive and store form submissions by itself. The recommended approach is to **embed a HighLevel-hosted form**, so submissions live in your existing HighLevel Contacts and Forms > Submissions area.

## Set up the form in HighLevel

1. Open the **Pinpoint Strategics sub-account** in HighLevel.
2. Go to **Sites > Forms**, then **Create New Form**.
3. Give the form a clear name such as **Pinpoint Strategics | Website Contact**.
4. Add the following fields, in this order:
   - Full Name (required)
   - Email (required)
   - Organization/Company (optional)
   - Inquiry Type (required; choices: Government agency, Prime contractor / teaming, Subcontractor partnership, General inquiry)
   - Message (required)
   - Permission-to-contact checkbox (required)
5. Optionally add a phone field if your team wants phone follow-up; don't require a phone number unnecessarily.
6. Match the design: navy #0B2340, gold #B59154, white and charcoal. Use clear labels and a full-width **Send Message** button.
7. Add a text note instructing submitters **not to include classified, export-controlled, sensitive government, or protected personal information**.
8. In form settings, configure **internal Email Notification** to your real business recipient. Set a confirmation / thank-you message.
9. Use HighLevel's built-in anti-spam controls where available.
10. Save and complete a test submission inside HighLevel. Check **Forms > Submissions** and Contacts for the submitted record.

## Get the embed code

1. Open the saved form.
2. Select the **Integrate** tab.
3. Select **Embed** and use the **Standard** layout for an inline contact form.
4. Copy the **Embed code**. A typical code snippet includes an `iframe` with a secure `src` containing `/widget/form/<form-id>`.
5. Copy the iframe's complete HTTPS `src` URL (not the full HTML tag).

## Connect the site in GitHub

1. In https://github.com/jstopper-png/pinpoint-strategics-website open `assets/js/site-config.js`.
2. Edit the `highLevelFormUrl` value from `''` to your form's HTTPS iframe URL.
3. Save/commit the change to `main`. GitHub Pages will publish the update.
4. Reload the Contact Us page. The inactive native form will be replaced by your actual HighLevel form.
5. Submit a test inquiry. Verify the receipt in HighLevel **Sites > Forms > Submissions** and **Contacts**. Check the notification email was received.
6. Check the form on mobile, especially dropdowns, consent checkbox and successful confirmation. The embedded frame is sized tall to avoid clipping.

### Recommended follow-up workflow

In HighLevel, create a Workflow whose trigger is **Form Submitted** and filter to the Pinpoint Strategics form:
- Add a tag such as `pinpoint-website-inquiry`.
- Alert your internal team.
- Optionally branch by **Inquiry Type** to assign agency, teaming, or subcontractor inquiries.
- Optionally acknowledge receipt using a verified sender and appropriate consent settings.
- Do not send automatic promises about contract awards, vetting, or timelines.

### Security and reliability

- Never place a HighLevel API key, client secret, or private integration token in the public repository.
- The iframe URL is a public form link and is intended for embedding.
- Do not treat the existing native form as an active CRM integration; it remains disabled until separately configured.
- If the Embed integration you copy has custom parameters or requires a resizing script, send the **full embed code** so it can be implemented exactly.
- Test a real submission after configuring the custom domain.

Official docs: https://help.gohighlevel.com/support/solutions/articles/155000009336-integrate-tab-in-highlevel-s-form-survey-quizzes and https://help.gohighlevel.com/support/solutions/articles/155000004549/
