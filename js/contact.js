// Yuvansh Works contact form.
// The form opens a pre-filled email draft. It does not send or store data on a server.
const YUVANSH_WORKS_CONTACT_EMAIL = 'goodlucklkw@gmail.com';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('project-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.classList.remove('error');
    status.textContent = '';

    if (!form.reportValidity()) {
      status.textContent = 'Please complete the required fields and tick the consent box.';
      status.classList.add('error');
      return;
    }

    const data = new FormData(form);
    const value = (key) => String(data.get(key) || '').trim();
    const name = value('name');
    const senderEmail = value('email');
    const business = value('business');
    const service = value('service');
    const budget = value('budget');
    const preferred = value('preferred') || 'Email';
    const message = value('message');

    if (!name || !senderEmail || !service || !message || !data.get('consent')) {
      status.textContent = 'Please complete all required fields and give consent before continuing.';
      status.classList.add('error');
      return;
    }

    const subject = `Website enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      `Business / organisation: ${business || 'Not provided'}`,
      `Service required: ${service}`,
      `Approximate budget: ${budget || 'Not provided'}`,
      `Preferred contact method: ${preferred}`,
      '',
      'Project details:',
      message
    ].join('\n');

    const mailto = `mailto:${YUVANSH_WORKS_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should open with the enquiry prepared. Review the details and press Send in your email app.';
    window.location.href = mailto;
  });
});
