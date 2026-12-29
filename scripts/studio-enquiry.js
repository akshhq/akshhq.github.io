/* Read the server's JSON receipt, never infer success from an opaque response. */
(() => {
  const form = document.getElementById('brief-form');
  if (!form) return;
  const endpoint = form.dataset.endpoint || '';
  const submit = document.getElementById('brief-submit');
  const consent = document.getElementById('brief-consent');
  const status = document.getElementById('brief-status');
  const dialog = document.getElementById('brief-receipt');
  const reference = document.getElementById('brief-reference');
  const connected = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
  let pending = false;
  if (connected) {
    submit.hidden = false;
    submit.disabled = false;
    consent.required = true;
    document.getElementById('brief-consent-label').hidden = false;
    document.getElementById('brief-disclaimer').textContent = 'Send your enquiry directly to AkshHQ. Your details are used to reply to your project request. You will receive a confirmation and reference code here.';
    document.getElementById('brief-whatsapp').classList.replace('contact-btn', 'outline-link');
  }
  dialog.addEventListener('close', () => submit.focus());
  document.getElementById('brief-receipt-close').addEventListener('click', () => dialog.close());
  document.getElementById('brief-reference-copy').addEventListener('click', async event => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(reference.textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select and copy the code';
    }
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    if (!connected) {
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
    if (!form.reportValidity()) return;
    pending = true;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your enquiry…';
    const payload = new URLSearchParams(new FormData(form));
    payload.set('format', 'json');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: payload,
        credentials: 'omit',
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Unconfirmed response');
      const receipt = await response.json();
      if (receipt.ok !== true) {
        status.textContent = typeof receipt.message === 'string' ? receipt.message : 'Unable to confirm your enquiry. Please contact AkshHQ directly.';
        return;
      }
      if (typeof receipt.reference !== 'string' || !/^AHQ-[A-F0-9]{8}$/.test(receipt.reference)) throw new Error('Invalid receipt');
      reference.textContent = receipt.reference;
      document.getElementById('brief-reference-copy').textContent = 'Copy reference';
      status.textContent = 'Enquiry received. Reference: ' + receipt.reference;
      form.reset();
      form.dispatchEvent(new Event('change', { bubbles: true }));
      dialog.showModal();
    } catch {
      status.textContent = 'We could not confirm delivery. Your details are still here. Please wait before retrying, or contact AkshHQ directly.';
    } finally {
      clearTimeout(timer);
      pending = false;
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();
