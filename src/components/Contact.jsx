import React, { useState } from 'react';
import {
  Mail,
  Send,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import './Contact.css';

const LinkedinGlyph = ({ size = 22 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.37 8.22 13.43 9.16 12.97 9.87V8.5H9.6C9.64 9.44 9.6 19.5 9.6 19.5H12.97V13.36C12.97 13.02 13 12.69 13.1 12.45C13.37 11.78 13.98 11.09 15.01 11.09C16.36 11.09 17.07 12.12 17.07 13.62V19.5H20.44V13.02Z" />
  </svg>
);

const GithubGlyph = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.62 8.84 21.98C9.34 22.07 9.52 21.76 9.52 21.49C9.52 21.25 9.51 20.45 9.51 19.6C7 20.07 6.35 18.97 6.15 18.4C6.04 18.11 5.55 17.22 5.12 16.98C4.77 16.79 4.27 16.32 5.11 16.31C5.9 16.3 6.47 17.06 6.66 17.37C7.57 18.93 9.02 18.49 9.6 18.22C9.69 17.55 9.95 17.1 10.24 16.84C8.02 16.58 5.69 15.7 5.69 11.78C5.69 10.67 6.08 9.75 6.72 9.04C6.62 8.78 6.27 7.72 6.82 6.3C6.82 6.3 7.66 6.02 9.57 7.34C10.37 7.11 11.22 7 12.07 7C12.92 7 13.77 7.11 14.57 7.34C16.48 6.01 17.32 6.3 17.32 6.3C17.87 7.72 17.52 8.78 17.42 9.04C18.06 9.75 18.45 10.66 18.45 11.78C18.45 15.71 16.11 16.58 13.88 16.84C14.25 17.16 14.57 17.78 14.57 18.74C14.57 20.11 14.56 21.21 14.56 21.49C14.56 21.76 14.74 22.08 15.25 21.98C19.21 20.62 22.07 16.77 22.07 12.25C22.07 6.59 17.52 2 12 2Z" />
  </svg>
);

const EnvelopeIllustration = () => (
  <svg
    className="contact-envelope-art"
    viewBox="0 0 360 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="envBodyGrad" x1="100" y1="120" x2="255" y2="235" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f5f3ff" />
        <stop offset="100%" stopColor="#ddd6fe" />
      </linearGradient>
      <linearGradient id="envBackGrad" x1="100" y1="80" x2="250" y2="175" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7c3aed" />
        <stop offset="100%" stopColor="#5b21b6" />
      </linearGradient>
      <linearGradient id="envFlapGrad" x1="105" y1="138" x2="245" y2="225" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ede9fe" />
        <stop offset="100%" stopColor="#c4b5fd" />
      </linearGradient>
      <linearGradient id="planeGrad" x1="255" y1="35" x2="320" y2="95" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a78bfa" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
      <linearGradient id="leafGrad1" x1="40" y1="145" x2="90" y2="205" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#6d28d9" />
      </linearGradient>
      <linearGradient id="potGrad" x1="48" y1="205" x2="96" y2="245" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f5f3ff" />
        <stop offset="100%" stopColor="#c4b5fd" />
      </linearGradient>
      <filter id="softShadow" x="60" y="60" width="230" height="205" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#7c3aed" floodOpacity="0.22" />
      </filter>
    </defs>

    {/* Ground soft ellipse shadow */}
    <ellipse cx="165" cy="242" rx="118" ry="18" fill="#8b5cf6" opacity="0.16" />

    {/* Dashed paper plane trail */}
    <path
      d="M242 184 C272 178, 286 150, 266 138 C248 128, 240 148, 256 152 C278 158, 294 128, 282 98"
      stroke="#8b5cf6"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
      opacity="0.72"
    />

    {/* Flying purple paper airplane */}
    <g filter="url(#softShadow)">
      <path d="M250 68 L322 38 L286 102 L273 78 L250 68 Z" fill="url(#planeGrad)" />
      <path d="M322 38 L273 78 L280 94 Z" fill="#5b21b6" opacity="0.45" />
    </g>

    {/* Sparkle lines left of envelope */}
    <g fill="#7c3aed">
      <rect x="64" y="62" width="5" height="24" rx="2.5" transform="rotate(-24 64 62)" />
      <rect x="48" y="88" width="5" height="18" rx="2.5" transform="rotate(-62 48 88)" />
      <rect x="52" y="114" width="5" height="14" rx="2.5" transform="rotate(-88 52 114)" />
    </g>

    {/* Envelope Group (slightly tilted) */}
    <g transform="rotate(-7 176 164)" filter="url(#softShadow)">
      {/* Back flap triangle */}
      <path d="M104 124 L176 68 L248 124 L248 212 C248 220 242 226 234 226 L118 226 C110 226 104 220 104 212 Z" fill="url(#envBackGrad)" />

      {/* Inner White Card with @ symbol */}
      <rect x="122" y="76" width="108" height="114" rx="14" fill="#ffffff" stroke="#ede9fe" strokeWidth="2" />
      <text
        x="176"
        y="142"
        textAnchor="middle"
        fill="#7c3aed"
        fontSize="62"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        @
      </text>

      {/* Front Envelope Pocket */}
      <path
        d="M104 124 L176 176 L248 124 L248 212 C248 220 242 226 234 226 L118 226 C110 226 104 220 104 212 Z"
        fill="url(#envBodyGrad)"
      />
      {/* Left/Right fold depth */}
      <path d="M104 124 L176 176 L104 222 Z" fill="url(#envFlapGrad)" opacity="0.55" />
      <path d="M248 124 L176 176 L248 222 Z" fill="url(#envFlapGrad)" opacity="0.72" />
      <path d="M108 222 L176 168 L244 222" stroke="#ffffff" strokeWidth="2" opacity="0.7" />
    </g>

    {/* Cute Potted Purple Plant */}
    <g>
      <path d="M72 204 C62 178, 36 172, 34 148 C52 148, 72 166, 74 204 Z" fill="url(#leafGrad1)" />
      <path d="M74 204 C74 172, 68 148, 78 130 C92 144, 88 176, 76 204 Z" fill="#8b5cf6" />
      <path d="M76 204 C84 180, 102 174, 108 156 C92 156, 78 172, 75 204 Z" fill="#6d28d9" />
      <path d="M52 202 L96 202 L89 238 C88 242 84 244 79 244 L69 244 C64 244 60 242 59 238 Z" fill="url(#potGrad)" />
      <ellipse cx="74" cy="202" rx="22" ry="5" fill="#ede9fe" />
    </g>
  </svg>
);

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.firstName.trim()) tempErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) tempErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: ''
      });
      setTimeout(() => {
        setSubmitted(false);
        setIsModalOpen(false);
      }, 2800);
    }, 1200);
  };

  return (
    <section id="contact" className="contact-section">
      {/* Decorative Pastel Shapes & Dot Grids */}
      <div className="contact-wave contact-wave-tl" aria-hidden="true"></div>
      <div className="contact-wave contact-wave-br" aria-hidden="true"></div>
      <div className="contact-dots contact-dots-tr" aria-hidden="true"></div>
      <div className="contact-dots contact-dots-bl" aria-hidden="true"></div>

      <div className="contact-inner">
        {/* Top Centered Pill Header */}
        <div className="contact-header-wrap">
          <div className="contact-pill-row">
            <span className="contact-header-line left" aria-hidden="true"></span>
            <div className="contact-pill-badge">
              <Mail size={22} className="contact-pill-icon" />
              <h2 className="contact-pill-title">
                Get in <span className="touch-accent">Touch</span>
              </h2>
            </div>
            <span className="contact-header-line right" aria-hidden="true"></span>
          </div>

          <p className="contact-subtitle">
            Have a project, collaboration idea, or just want to say hi?
          </p>

          <div className="contact-callout-wrap">
            <span className="contact-callout">Feel free to reach out!</span>
            <svg className="contact-callout-underline" viewBox="0 0 190 12" fill="none" aria-hidden="true">
              <path d="M3 9 C55 2, 130 2, 187 8" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
            <div className="contact-callout-spark" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="contact-main-grid">
          {/* Left: 3D Envelope Illustration */}
          <div className="contact-illustration-col">
            <EnvelopeIllustration />
          </div>

          {/* Right: 3-Column Info Card + Socials + Send a Message Button */}
          <div className="contact-links-col">
            <div className="contact-summary-card">
              <a href="mailto:moumidey91@gmail.com" className="contact-method">
                <span className="method-icon icon-mail">
                  <Mail size={21} />
                </span>
                <span className="method-label">Email</span>
                <span className="method-value method-accent">moumidey91@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/moumi-dey-235004359/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method with-divider"
              >
                <span className="method-icon icon-linkedin">
                  <LinkedinGlyph size={22} />
                </span>
                <span className="method-label">LinkedIn</span>
                <span className="method-value">/in/moumi-dey</span>
              </a>

              <a
                href="https://github.com/moumidey91-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method with-divider"
              >
                <span className="method-icon icon-github">
                  <GithubGlyph size={24} />
                </span>
                <span className="method-label">GitHub</span>
                <span className="method-value">/moumidey91-dev</span>
              </a>
            </div>

            <div className="contact-connect-row">
              <span className="connect-line" aria-hidden="true"></span>
              <span className="connect-label">Let&rsquo;s connect on</span>
              <span className="connect-line" aria-hidden="true"></span>
            </div>

            <div className="contact-social-circles">
              <a
                href="https://www.linkedin.com/in/moumi-dey-235004359/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle sc-linkedin"
                aria-label="LinkedIn"
              >
                <LinkedinGlyph size={20} />
              </a>
              <a
                href="https://github.com/moumidey91-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle sc-github"
                aria-label="GitHub"
              >
                <GithubGlyph size={22} />
              </a>
              <a
                href="mailto:moumidey91@gmail.com"
                className="social-circle sc-mail"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            <div className="contact-cta-wrap">
              <div className="cta-spark-left" aria-hidden="true">
                <span></span>
                <span></span>
              </div>
              <button
                type="button"
                className="send-msg-trigger"
                onClick={() => setIsModalOpen(true)}
              >
                <span>Send a Message</span>
                <Send size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {isModalOpen && (
        <div
          className="contact-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div className="contact-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="contact-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close message form"
            >
              <X size={20} />
            </button>

            <h3 id="contact-modal-title" className="contact-modal-title">
              Send a <span className="touch-accent">Message</span>
            </h3>
            <p className="contact-modal-subtitle">
              Fill out the form below and Moumi will get back to you soon.
            </p>

            {submitted ? (
              <div className="success-message">
                <CheckCircle className="success-icon" size={52} />
                <h4>Message Sent Successfully!</h4>
                <p>Thank you for reaching out. I&rsquo;ll reply shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={errors.firstName ? 'error-input' : ''}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.firstName}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={errors.lastName ? 'error-input' : ''}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'error-input' : ''}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone (Optional)</label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={errors.message ? 'error-input' : ''}
                    placeholder="Tell me about your project..."
                  ></textarea>
                  {errors.message && (
                    <span className="error-text">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="send-msg-trigger modal-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
