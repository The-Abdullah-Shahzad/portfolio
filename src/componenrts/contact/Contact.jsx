import React, { useRef, useState } from 'react';
import { FiLinkedin, FiMail } from 'react-icons/fi';
import { FaFacebookMessenger, FaWhatsapp } from 'react-icons/fa';
import { profile } from '../../profile';

// Web3Forms delivers messages to the inbox this key was created for.
// The key is meant to be public. Get one at https://web3forms.com
const WEB3FORMS_KEY = '9324c140-0fb4-46a8-8fa5-6e137147e567';

async function sendMessage(form) {
  if (!WEB3FORMS_KEY) throw new Error('Add your Web3Forms access key in Contact.jsx');

  const data = new FormData(form);
  data.append('access_key', WEB3FORMS_KEY);
  data.append('subject', `Portfolio message from ${data.get('name')}`);
  data.append('from_name', 'Portfolio contact form');

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: data,
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || 'Web3Forms rejected the message');
}

const contactLinks = [
  { label: profile.email, href: 'mailto:' + profile.email, Icon: FiMail },
  { label: 'LinkedIn', href: profile.linkedin, Icon: FiLinkedin },
  { label: 'WhatsApp', href: profile.whatsapp, Icon: FaWhatsapp },
  { label: 'Messenger', href: profile.messenger, Icon: FaFacebookMessenger },
];

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const submitting = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    submitting.current = true;
    setStatus('sending');

    try {
      await sendMessage(form);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Contact form:', error.message);
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  const sending = status === 'sending';

  return (
    <section id="contact" className="section container" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-layout">
        <div className="contact-intro">
          <h2 id="contact-title">Hiring, or have a project in mind?</h2>
          <p>Send me a message, or reach me directly.</p>
          <ul className="contact-links">
            {contactLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" /> {label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          {/* Hidden from people; bots that tick it are rejected as spam */}
          <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />
          <div className="form-row">
            <label htmlFor="contact-name">Name
              <input id="contact-name" name="name" autoComplete="name" required readOnly={sending} />
            </label>
            <label htmlFor="contact-email">Email
              <input id="contact-email" name="email" type="email" autoComplete="email" required readOnly={sending} />
            </label>
          </div>
          <label htmlFor="contact-message">Message
            <textarea id="contact-message" name="message" rows="5" required readOnly={sending} />
          </label>
          <button type="submit" className="button button-primary" disabled={sending}>
            {sending ? 'Sending…' : 'Send message'}
          </button>
          <div className="form-status" role="status">
            {status === 'sending' && 'Sending your message.'}
            {status === 'sent' && 'Message sent. Thanks for getting in touch.'}
            {status === 'error' && <>Your message couldn’t be sent. Try again or <a href={'mailto:' + profile.email}>email me directly</a>.</>}
          </div>
        </form>
      </div>
    </section>
  );
}
