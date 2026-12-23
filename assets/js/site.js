(() => {
  "use strict";
  const config = window.PINPOINT_CONFIG || {};
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-navigation");
  if (menu && nav) {
    const close = () => {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation menu");
      nav.classList.remove("is-open");
    };
    menu.addEventListener("click", () => {
      const open = menu.getAttribute("aria-expanded") !== "true";
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
    document.addEventListener("keydown", event => { if (event.key === "Escape") close(); });
  }
  document.querySelectorAll("[data-current-year]").forEach(el => el.textContent = new Date().getFullYear());
  const emailLink = document.querySelector("[data-contact-email-link]");
  const emailRow = document.querySelector("[data-contact-email-row]");
  const phoneLink = document.querySelector("[data-contact-phone-link]");
  const phoneRow = document.querySelector("[data-contact-phone-row]");
  const isEmail = value => typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  if (emailLink && emailRow && isEmail(config.contactEmail)) {
    emailRow.hidden = false;
    emailLink.href = "mailto:" + config.contactEmail;
    emailLink.textContent = config.contactEmail;
  }
  if (phoneLink && phoneRow && config.phoneNumber) {
    phoneRow.hidden = false;
    phoneLink.href = "tel:" + String(config.phoneNumber).replace(/[^\d+]/g, "");
    phoneLink.textContent = config.phoneNumber;
  }
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const slot = document.querySelector("#highlevel-form-slot");
  let highLevelUrl = null;
  try {
    const value = String(config.highLevelFormUrl || "").trim();
    if (value) {
      const candidate = new URL(value);
      const formId = candidate.pathname.match(/^\/widget\/form\/([a-zA-Z0-9_-]+)\/?$/);
      if (candidate.protocol === "https:" && formId) highLevelUrl = candidate.href;
    }
  } catch (_) { /* Ignore an unset or malformed URL. */ }
  if (highLevelUrl && slot) {
    const iframe = document.createElement("iframe");
    iframe.title = "Pinpoint Strategics secure inquiry form";
    iframe.src = highLevelUrl;
    iframe.className = "highlevel-form-frame";
    iframe.loading = "eager";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    slot.hidden = false;
    slot.appendChild(iframe);
    const note = document.createElement("p");
    note.className = "form-privacy";
    note.textContent = "Do not submit classified, export-controlled, or sensitive government information.";
    slot.appendChild(note);
    form.hidden = true;
    return;
  }
  const submit = document.querySelector("#contact-submit");
  const notice = document.querySelector("#form-config-notice");
  const status = document.querySelector("#form-status");
  const endpoint = String(config.contactFormEndpoint || "").trim();
  const emailTo = String(config.contactEmail || "").trim();
  const endpointValid = endpoint.startsWith("https://");
  const emailValid = isEmail(emailTo);
  if (!endpointValid && !emailValid) {
    if (notice) notice.hidden = false;
    if (submit) {
      submit.disabled = true;
      submit.title = "Online submissions are not yet available";
    }
  }
  const setStatus = (message, kind = "") => {
    if (status) {
      status.textContent = message;
      status.className = "form-status" + (kind ? " is-" + kind : "");
    }
  };
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (form.elements.website?.value || !form.reportValidity()) return;
    if (!endpointValid && !emailValid) {
      setStatus("Online submissions are not available yet.", "error");
      return;
    }
    const data = new FormData(form);
    const fields = Object.fromEntries(data.entries());
    if (endpointValid) {
      submit.disabled = true;
      setStatus("Sending…");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Submission rejected");
        form.reset();
        setStatus("Thank you. Your inquiry has been submitted.", "success");
      } catch (_) {
        setStatus("We could not send your inquiry. Please try again later.", "error");
      } finally {
        submit.disabled = false;
      }
    } else {
      const lines = [
        "Name: " + (fields.name || ""),
        "Email: " + (fields.email || ""),
        "Organization: " + (fields.organization || ""),
        "Inquiry type: " + (fields.inquiry_type || ""),
        "",
        String(fields.message || "")
      ].join("\n");
      location.href = "mailto:" + emailTo + "?subject=" + encodeURIComponent("Pinpoint Strategics inquiry") + "&body=" + encodeURIComponent(lines);
      setStatus("Your email application should open. Send the message to complete your inquiry.", "success");
    }
  });
})();