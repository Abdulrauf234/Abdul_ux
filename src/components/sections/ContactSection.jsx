import React, { useRef, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { sanitizeExternalUrl } from '../../utils/sanitize';
import './ContactSection.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ContactSection({ contact, siteSettings }) {
  const { submitContactMessage } = usePortfolio();
  const mountTimeRef = useRef(Date.now());
  const lastSubmitRef = useRef(0);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Honeypot trap for automated spam bots
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }

  const configuredSocials = (contact?.socials || []).filter(
    (s) => s.enabled !== false && sanitizeExternalUrl(s.url)
  );

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 2) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10)
      next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    // Spam guard 1: Honeypot check
    if (form.website.trim() !== '') {
      setStatus({ type: 'success', text: 'Message received. Thank you for reaching out.' });
      return;
    }

    // Spam guard 2: Minimum human interaction time (2 seconds)
    if (Date.now() - mountTimeRef.current < 2000) {
      setStatus({
        type: 'error',
        text: 'Please take a moment to complete the form before submitting.',
      });
      return;
    }

    // Spam guard 3: Client cooldown (20 seconds)
    if (Date.now() - lastSubmitRef.current < 20000) {
      setStatus({
        type: 'error',
        text: 'Please wait a few seconds before sending another message.',
      });
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitContactMessage({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      lastSubmitRef.current = Date.now();
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
      setErrors({});
      setStatus({
        type: 'success',
        text: `Thank you! Your message for ${siteSettings.fullName} has been delivered.`,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err?.message ||
          'Something went wrong while sending your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section--bordered">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" />
              Contact
            </span>

            <h2 className="section-title">
              {contact.headline || "Have an idea? Let's make it happen."}
            </h2>

            <p className="section-subtitle">
              {contact.subtext ||
                'Have a project in mind, a creative collaboration, or simply want to connect? Send a message directly using the form.'}
            </p>

            <div className="contact-identity-card">
              <div className="contact-identity-card__row">
                <span className="contact-identity-card__name">{siteSettings.fullName}</span>
                <span className="tag tag--accent">{siteSettings.brandShort}</span>
              </div>

              {contact.email && (
                <a href={`mailto:${contact.email}`} className="contact-detail-link">
                  <Mail size={16} />
                  <span>{contact.email}</span>
                </a>
              )}

              {contact.location && (
                <div className="contact-detail-link">
                  <MapPin size={16} />
                  <span>{contact.location}</span>
                </div>
              )}

              {configuredSocials.length > 0 ? (
                <div className="contact-socials">
                  {configuredSocials.map((soc) => (
                    <a
                      key={soc.id}
                      href={sanitizeExternalUrl(soc.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-pill"
                    >
                      <span>{soc.platform}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="contact-note">
                  Direct email &amp; social links can be configured anytime in the Admin Dashboard. Inquiries sent here go straight to the portfolio inbox.
                </p>
              )}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {/* Honeypot anti-spam field */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                  maxLength={100}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@domain.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  maxLength={160}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Project collaboration, design inquiry, or hello"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                aria-invalid={Boolean(errors.subject)}
                maxLength={150}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell me about what you're building or exploring..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
                maxLength={3000}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status && (
              <div
                className={`contact-alert ${
                  status.type === 'success' ? 'contact-alert--success' : 'contact-alert--error'
                }`}
                role="status"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <AlertCircle size={17} />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <div className="contact-form__footer">
              <span className="contact-spam-note">
                <ShieldCheck size={14} />
                <span>Spam-protected direct submission</span>
              </span>

              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitting}
              >
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                <Send size={15} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
