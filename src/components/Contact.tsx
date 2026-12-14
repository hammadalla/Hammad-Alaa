import { contact } from '../content';
import { ContactForm } from './ContactForm';
import { Line } from './Line';

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="section-head">
        <h2 className="label" id="contact-title">
          <Line>{contact.label}</Line>
        </h2>
        <p className="label label--dim">{contact.heading}</p>
      </div>

      <div className="contact__body">
        <p className="contact__sub">{contact.sub}</p>

        <dl className="contact__methods">
          <div>
            <dt className="label label--dim">Email</dt>
            <dd>
              <a className="contact__mail" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label label--dim">Phone</dt>
            <dd>
              <a className="contact__mail" href={contact.phoneHref}>
                {contact.phone}
              </a>
            </dd>
          </div>
        </dl>

        <ContactForm />

        <div className="contact__connect">
          <p className="label label--dim">{contact.connectLabel}</p>
          <p className="contact__connect-sub">{contact.connectSub}</p>
          <div className="contact__actions">
            <a className="btn btn--solid" href={`mailto:${contact.email}`}>
              {contact.connectCta}
            </a>
            <a className="btn btn--ghost" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp <span className="arrow" aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <ul className="contact__socials">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
