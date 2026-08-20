import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Github, Linkedin, MessageSquare, Sparkles, FileText, Loader2, AlertCircle, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMessage('');

    try {
      // Send directly to Bhuvaneshwaran's email via FormSubmit AJAX service
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: `Portfolio Message from ${formData.name}: ${formData.subject}`,
          message: formData.message,
          _replyto: formData.email,
          _template: 'table'
        })
      });

      const result = await response.json();

      if (response.ok || result.success === "true" || result.success === true) {
        // Trigger celebratory confetti effect
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.7 },
          colors: ['#06b6d4', '#3b82f6', '#10b981', '#8b5cf6']
        });

        setSubmitted(true);
        setIsSending(false);
      } else {
        throw new Error(result.message || 'Failed to deliver message.');
      }
    } catch (err) {
      console.warn("API delivery fallback:", err);
      // If network or adblocker blocks AJAX, provide automatic fallback
      setErrorMessage("Could not send automatically. Click below to send directly from your email app.");
      setIsSending(false);
    }
  };

  const handleMailtoFallback = () => {
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
      `Hi Bhuvaneshwaran,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  const resetForm = () => {
    setSubmitted(false);
    setErrorMessage('');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Great Together</span>
          </h2>
          <p className="section-subtitle">
            Whether you have an exciting software role, a project collaboration, or just want to connect — messages sent here are delivered directly to my email inbox!
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Column: Direct Info Cards */}
          <div className="contact-info-col">
            <div className="glass-card contact-info-card">
              <h3 className="info-card-title">Contact Channels</h3>
              <p className="info-card-desc">
                Feel free to reach out directly via email, phone, or connect with me on professional platforms.
              </p>

              <div className="contact-methods-list">
                {/* Email Item */}
                <div className="contact-method-item">
                  <div className="method-icon-box cyan">
                    <Mail size={20} color="#38bdf8" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">Email Address</span>
                    <a href={`mailto:${personalInfo.email}`} className="method-value">
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="method-copy-btn"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle2 size={16} color="#34d399" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="contact-method-item">
                  <div className="method-icon-box emerald">
                    <Phone size={20} color="#34d399" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">Phone / WhatsApp</span>
                    <a href={`tel:${personalInfo.phone}`} className="method-value">
                      {personalInfo.phone}
                    </a>
                  </div>
                  <button
                    onClick={copyPhone}
                    className="method-copy-btn"
                    title="Copy Phone"
                    aria-label="Copy Phone"
                  >
                    {copiedPhone ? <CheckCircle2 size={16} color="#34d399" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="contact-method-item">
                  <div className="method-icon-box purple">
                    <MapPin size={20} color="#c084fc" />
                  </div>
                  <div className="method-details">
                    <span className="method-label">Location</span>
                    <span className="method-value-static">{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Channels & Resume */}
              <div className="socials-wrapper">
                <span className="socials-heading">Connect & Documents:</span>
                <div className="socials-buttons-row">
                  <a
                    href={personalInfo.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill-btn resume-pill"
                  >
                    <FileText size={16} color="#38bdf8" />
                    <span>View Resume (PDF)</span>
                  </a>
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill-btn"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill-btn"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="contact-form-col">
            <div className="glass-card contact-form-card">
              <h3 className="form-card-title">Send a Direct Message</h3>

              {submitted ? (
                <div className="submission-success">
                  <div className="success-icon-box">
                    <CheckCircle2 size={40} color="#10b981" />
                  </div>
                  <h4>Message Sent Successfully!</h4>
                  <p>
                    Your message has been delivered directly to <strong>{personalInfo.email}</strong>. Bhuvaneshwaran will reply to your email shortly.
                  </p>
                  <button onClick={resetForm} className="btn btn-secondary btn-sm" style={{ marginTop: '12px' }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. Alex Smith"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        disabled={isSending}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Your Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                        disabled={isSending}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject / Opportunity</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      placeholder="Software Engineer Role / Project Collaboration"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input"
                      disabled={isSending}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      required
                      placeholder="Hello Bhuvaneshwaran, I would like to discuss..."
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      disabled={isSending}
                    ></textarea>
                  </div>

                  {errorMessage && (
                    <div className="form-error-banner">
                      <AlertCircle size={18} color="#f43f5e" />
                      <div>
                        <p className="error-text">{errorMessage}</p>
                        <button type="button" onClick={handleMailtoFallback} className="btn-error-mailto">
                          <span>Open in Email App</span>
                          <ExternalLink size={13} />
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary form-submit-btn"
                    disabled={isSending}
                  >
                    {isSending ? (
                      <>
                        <Loader2 size={18} className="spinner-icon" />
                        <span>Sending to Inbox...</span>
                      </>
                    ) : (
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
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
        }

        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          gap: 32px;
        }

        .contact-info-card {
          padding: 32px;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .info-card-title, .form-card-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 8px;
        }

        .info-card-desc {
          font-size: 0.92rem;
          color: var(--text-muted);
          margin-bottom: 28px;
          line-height: 1.5;
        }

        .contact-methods-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .contact-method-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-md);
          position: relative;
        }

        .method-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .method-icon-box.cyan {
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
        }

        .method-icon-box.emerald {
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .method-icon-box.purple {
          background: rgba(139, 92, 246, 0.12);
          border: 1px solid rgba(139, 92, 246, 0.25);
        }

        .method-details {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .method-label {
          font-size: 0.76rem;
          font-family: var(--font-mono);
          color: var(--text-dim);
          text-transform: uppercase;
        }

        .method-value {
          color: var(--text-white);
          text-decoration: none;
          font-size: 0.92rem;
          font-weight: 600;
          transition: color 0.2s;
        }

        .method-value:hover {
          color: var(--accent-cyan);
        }

        .method-value-static {
          color: var(--text-white);
          font-size: 0.92rem;
          font-weight: 600;
        }

        .method-copy-btn {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .method-copy-btn:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
        }

        .socials-wrapper {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .socials-heading {
          display: block;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-dim);
          margin-bottom: 12px;
        }

        .socials-buttons-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .social-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-main);
          padding: 8px 16px;
          border-radius: var(--radius-full);
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s;
        }

        .social-pill-btn:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
          transform: translateY(-2px);
        }

        /* Form */
        .contact-form-card {
          padding: 32px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 16px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .form-input {
          width: 100%;
          background: rgba(10, 15, 29, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          padding: 12px 16px;
          font-family: var(--font-body);
          font-size: 0.92rem;
          color: var(--text-white);
          outline: none;
          transition: all 0.2s ease;
        }

        .form-input:focus {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.25);
          background: rgba(15, 23, 42, 0.9);
        }

        .form-input:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .form-textarea {
          resize: vertical;
          min-height: 110px;
        }

        .form-submit-btn {
          width: 100%;
          padding: 14px;
          margin-top: 6px;
        }

        .form-submit-btn:disabled {
          opacity: 0.75;
          cursor: wait;
        }

        .spinner-icon {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .form-error-banner {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: rgba(244, 63, 94, 0.1);
          border: 1px solid rgba(244, 63, 94, 0.25);
          padding: 12px 16px;
          border-radius: var(--radius-md);
        }

        .error-text {
          font-size: 0.84rem;
          color: #fda4af;
          margin-bottom: 6px;
        }

        .btn-error-mailto {
          background: transparent;
          border: none;
          color: #38bdf8;
          font-weight: 700;
          font-size: 0.82rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 0;
          text-decoration: underline;
        }

        .submission-success {
          text-align: center;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .success-icon-box {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .submission-success h4 {
          font-size: 1.35rem;
          color: var(--text-white);
        }

        .submission-success p {
          color: var(--text-muted);
          font-size: 0.92rem;
          max-width: 420px;
          line-height: 1.6;
        }

        .submission-success strong {
          color: var(--accent-cyan);
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
            max-width: 600px;
            margin: 0 auto;
            gap: 28px;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 540px) {
          .contact-info-card, .contact-form-card {
            padding: 22px 16px;
          }
          .info-card-title, .form-card-title {
            font-size: 1.2rem;
          }
          .contact-methods-list {
            gap: 12px;
            margin-bottom: 24px;
          }
          .contact-method-item {
            padding: 12px;
            gap: 10px;
          }
          .method-icon-box {
            width: 38px;
            height: 38px;
          }
          .method-value, .method-value-static {
            font-size: 0.86rem;
            word-break: break-all;
          }
          .socials-buttons-row {
            flex-direction: column;
            gap: 8px;
          }
          .social-pill-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
