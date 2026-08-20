import React from 'react';
import { ArrowUp, Heart, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      <div className="section-container footer-content">
        {/* Main Row */}
        <div className="footer-main-row">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-badge">B</div>
              <span className="logo-text">{personalInfo.name}</span>
            </div>
            <p className="footer-bio">
              Software Engineer & Computer Science Graduate (2025) dedicated to building clean, high-performance web applications and data analytics solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-group">
            <h4 className="footer-links-heading">Navigation</h4>
            <div className="footer-links-list">
              <a href="#hero">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
              <a href="#certifications">Certifications</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          {/* Quick Connect & Back to Top */}
          <div className="footer-action-col">
            <h4 className="footer-links-heading">Connect</h4>
            <div className="footer-social-row">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="footer-social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <button onClick={scrollToTop} className="btn btn-secondary btn-sm back-to-top-btn">
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom-row">
          <p className="footer-copy">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <div className="footer-badge-item">
            <span>Built with React & Vite</span>
            <Sparkles size={13} color="#38bdf8" />
          </div>
        </div>
      </div>

      <style>{`
        .footer-container {
          position: relative;
          background: rgba(9, 13, 22, 0.95);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-top: 60px;
        }

        .footer-content {
          padding: 60px 24px 30px;
        }

        .footer-main-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .footer-bio {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 360px;
        }

        .footer-links-heading {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 16px;
          letter-spacing: 0.5px;
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-links-list a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.88rem;
          transition: color 0.2s;
        }

        .footer-links-list a:hover {
          color: var(--accent-cyan);
        }

        .footer-action-col {
          display: flex;
          flex-direction: column;
        }

        .footer-social-row {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }

        .footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          text-decoration: none;
          transition: all 0.2s;
        }

        .footer-social-btn:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
          transform: translateY(-2px);
        }

        .back-to-top-btn {
          align-self: flex-start;
        }

        .footer-bottom-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          font-size: 0.84rem;
          color: var(--text-dim);
        }

        .footer-badge-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .footer-main-row {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 32px;
          }
          .footer-brand {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .footer-logo {
            justify-content: center;
          }
          .footer-bio {
            text-align: center;
            margin: 0 auto;
          }
          .footer-links-group {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .footer-links-list {
            align-items: center;
          }
          .footer-action-col {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .footer-social-row {
            justify-content: center;
          }
          .back-to-top-btn {
            align-self: center;
          }
          .footer-bottom-row {
            flex-direction: column;
            gap: 12px;
            text-align: center;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
