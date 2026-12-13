import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { SectionHeader } from '../components/SectionHeader';
import { profile } from '../data/profile';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hi Pushpak,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Get in"
          accent="touch"
          description="Open to software development roles, internships, and collaborative projects. Reach out directly or send a message below."
        />

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact-card-heading">Direct Details</h3>

            <div className="contact-details-list">
              <div className="contact-detail-row">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Email</span>
                  <a href={`mailto:${profile.email}`} className="contact-detail-link">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact-detail-row">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className="contact-detail-text">
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">{profile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-links-group">
              <p className="contact-links-title">Social Profiles</p>
              <div className="contact-action-links">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm contact-profile-btn"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm contact-profile-btn"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="glass-card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact-card-heading">Send a Message</h3>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                />
                {errors.name && (
                  <p id="error-name" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                />
                {errors.email && (
                  <p id="error-email" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Opportunity, collaboration, or question"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className={`form-input ${errors.subject ? 'has-error' : ''}`}
              />
              {errors.subject && (
                <p id="error-subject" className="form-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
              />
              {errors.message && (
                <p id="error-message" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="form-footer">
              <button type="submit" className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>Send via Email Client</span>
              </button>

              {submitted && (
                <p className="form-success" role="status">
                  Your default email client has been opened with your message pre-filled. You can also write directly to{' '}
                  <a href={`mailto:${profile.email}`} className="inline-mail-link">
                    {profile.email}
                  </a>.
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
