import { useId, useState } from 'react';
import { contactForm } from '../config';
import { contact } from '../content';

type Values = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: Values = { name: '', email: '', message: '' };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please add your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please add an email address I can reply to.';
  }
  if (values.message.trim().length < 10) errors.message = 'A sentence or two is enough, at least 10 characters.';
  return errors;
}

function mailtoHref(values: Values): string {
  const subject = encodeURIComponent(contactForm.subject);
  const body = encodeURIComponent(
    `${values.message}\n\n${values.name}${values.email ? ` (${values.email})` : ''}`,
  );
  return `mailto:${contact.email}?subject=${subject}&body=${body}`;
}

async function deliver(values: Values): Promise<void> {
  const { provider, endpoint, subject } = contactForm;
  if (!endpoint) throw new Error('no-endpoint');

  if (provider === 'web3forms') {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: endpoint,
        subject,
        name: values.name,
        email: values.email,
        message: values.message,
        botcheck: false,
      }),
    });
    const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
    if (!response.ok || !data?.success) throw new Error('send-failed');
    return;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      message: values.message,
      _subject: subject,
    }),
  });
  if (!response.ok) throw new Error('send-failed');
}

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [honeypot, setHoneypot] = useState('');
  const [touchedSubmit, setTouchedSubmit] = useState(false);

  const field = (key: keyof Values) => ({
    id: `${formId}-${key}`,
    name: key,
    value: values[key],
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${formId}-${key}-error` : undefined,
    onBlur: () => {
      if (touchedSubmit) setErrors(validate(values));
    },
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [key]: event.target.value };
      setValues(next);
      if (touchedSubmit) setErrors(validate(next));
    },
  });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouchedSubmit(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('idle');
      return;
    }
    // Honeypot: a real person never fills the hidden field.
    if (honeypot.trim() !== '') {
      setStatus('success');
      return;
    }
    setStatus('submitting');
    try {
      await deliver(values);
      setStatus('success');
      setValues(EMPTY);
      setTouchedSubmit(false);
    } catch {
      setStatus('error');
    }
  };

  const unconfigured = contactForm.endpoint === '';

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p className="label label--dim form__label">Send me a message</p>

      <div className="form__row">
        <div className="field">
          <label htmlFor={`${formId}-name`}>Name</label>
          <input {...field('name')} type="text" autoComplete="name" placeholder="Your name" />
          {errors.name ? (
            <p className="field__error" id={`${formId}-name-error`}>
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor={`${formId}-email`}>Email</label>
          <input {...field('email')} type="email" autoComplete="email" placeholder="Your email" />
          {errors.email ? (
            <p className="field__error" id={`${formId}-email-error`}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${formId}-message`}>Message</label>
        <textarea {...field('message')} rows={5} placeholder="Your message" />
        {errors.message ? (
          <p className="field__error" id={`${formId}-message-error`}>
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* honeypot: hidden from people, filled by bots */}
      <div className="field field--trap" aria-hidden="true">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input
          id={`${formId}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="form__actions">
        <button className="btn btn--solid" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send Message'}
        </button>
        <a className="textlink textlink--sm" href={`mailto:${contact.email}`}>
          Or email me directly
        </a>
      </div>

      <div className="form__status" aria-live="polite">
        {status === 'success' ? (
          <p className="form__ok">Message sent. I&apos;ll reply to your email.</p>
        ) : null}
        {status === 'error' ? (
          <p className="form__fail" role="alert">
            {unconfigured
              ? 'The form is not connected to a sending service yet, so nothing was sent.'
              : 'That did not go through. Nothing was sent.'}{' '}
            <a href={mailtoHref(values)}>Send it as an email instead</a>.
          </p>
        ) : null}
      </div>
    </form>
  );
}
