/* Native HTML POST receives the Apps Script receipt, without relying on opaque CORS responses. */
(() => {
  const form = document.getElementById('brief-form');
  if (!form) return;
  const endpoint = form.dataset.endpoint || '';
  const submit = document.getElementById('brief-submit');
  const consent = document.getElementById('brief-consent');
  const status = document.getElementById('brief-status');
  const connected = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
  if (connected) {
    form.action = endpoint;
    submit.hidden = false;
    submit.disabled = false;
    consent.required = true;
    document.getElementById('brief-consent-label').hidden = false;
    document.getElementById('brief-disclaimer').textContent = 'Send your enquiry directly to AkshHQ. Your details are used to reply to your project request. A confirmed receipt appears after submission; you can also use WhatsApp or prepare an email draft.';
    document.getElementById('brief-whatsapp').classList.replace('contact-btn', 'outline-link');
  }
  form.addEventListener('submit', event => {
    if (!connected) {
      event.preventDefault();
      status.textContent = 'Direct submission is not available yet. Use WhatsApp or the email draft.';
      return;
    }
    const business = document.getElementById('brief-business');
    const objective = document.getElementById('brief-notes');
    const website = document.getElementById('brief-website');
    business.setCustomValidity(business.value.trim() ? '' : 'Please enter your business name.');
    objective.setCustomValidity(objective.value.trim().length >= 5 ? '' : 'Please describe your project objective.');
    let urlOk = true;
    if (website.value.trim()) {
      try { const u = new URL(website.value.trim()); urlOk = ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password; }
      catch { urlOk = false; }
    }
    website.setCustomValidity(urlOk ? '' : 'Please enter an http or https URL.');
    if (!form.reportValidity()) { event.preventDefault(); return; }
    if (submit.disabled) { event.preventDefault(); return; }
    submit.disabled = true;
    status.textContent = 'Sending your enquiry. Please wait for the confirmed receipt.';
  });
  window.addEventListener('pageshow', () => { if (connected) submit.disabled = false; });
})();
