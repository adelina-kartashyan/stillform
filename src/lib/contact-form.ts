/**
 * Contact form: accessible inline validation + async submit.
 * Works without JS as a normal POST to the form action.
 */
export function initContactForm(form: HTMLFormElement) {
  if (form.dataset.formReady) return;
  form.dataset.formReady = 'true';
  form.noValidate = true;

  const status = form.querySelector<HTMLElement>('[data-form-status]')!;

  // Pre-select the project type from the contact band (/contact?type=hospitality).
  const preset = new URLSearchParams(window.location.search).get('type');
  if (preset) {
    const radio = [...form.querySelectorAll<HTMLInputElement>('input[type="radio"][name="projectType"]')].find(
      (r) => r.value === preset
    );
    if (radio) radio.checked = true;
  }
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;

  const errorFor = (field: HTMLInputElement | HTMLTextAreaElement) =>
    form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);

  const validate = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const valid = field.checkValidity();
    const error = errorFor(field);
    if (field.type !== 'radio') field.setAttribute('aria-invalid', String(!valid));
    if (error) error.textContent = valid ? '' : field.dataset.message || field.validationMessage;
    return valid;
  };

  const fields = () =>
    [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea')].filter(
      (f) => f.willValidate
    );

  form.addEventListener('focusout', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.willValidate && t.value) validate(t);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = fields().filter((f) => !validate(f));
    if (invalid.length) {
      status.textContent = 'Please check the highlighted fields.';
      invalid[0].focus();
      return;
    }

    if (!form.action || form.getAttribute('action') === '') {
      status.textContent = import.meta.env.DEV
        ? 'Form endpoint not configured — set PUBLIC_FORM_ENDPOINT in .env.'
        : 'Sorry, the form is unavailable. Please email us directly.';
      return;
    }

    submit.disabled = true;
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      form.dataset.state = 'sent';
      status.textContent = 'Thank you. We will be in touch within two working days.';
    } catch {
      status.textContent = 'Something went wrong. Please try again or email us directly.';
    } finally {
      submit.disabled = false;
    }
  });
}
