import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Sparkles, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section spy
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <a href="#hero" className="navbar-logo">
          <div className="logo-badge">B</div>
          <span className="logo-text">
            Bhuvaneshwaran<span className="logo-dot">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
            >
              {link.name}
              {activeSection === link.href.substring(1) && <span className="active-pill" />}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="navbar-actions">
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-glow btn-sm nav-resume-btn desktop-only"
            title="Open PDF Resume"
          >
            <FileText size={15} />
            <span>Resume</span>
          </a>

          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noreferrer"
            className="icon-btn desktop-only"
            title="GitHub"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-btn desktop-only"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="#contact" className="btn btn-primary btn-sm nav-cta desktop-only">
            <span>Let's Talk</span>
            <Sparkles size={14} />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel">
          <div className="mobile-drawer-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`mobile-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            
            <div className="mobile-drawer-cta">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-glow"
                style={{ width: '100%', marginBottom: '10px' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <FileText size={16} />
                <span>Open Resume (PDF)</span>
              </a>

              <div className="mobile-socials-row">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>

              <a
                href="#contact"
                className="btn btn-primary"
                onClick={() => setMobileMenuOpen(false)}
                style={{ width: '100%', marginTop: '10px' }}
              >
                <span>Get In Touch</span>
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 16px 0;
          transition: all 0.3s ease;
        }

        .navbar-header.scrolled {
          padding: 10px 0;
          background: rgba(9, 13, 22, 0.88);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #ffffff;
        }

        .logo-badge {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          color: white;
          font-weight: 800;
          font-family: var(--font-heading);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.4);
          flex-shrink: 0;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
          white-space: nowrap;
        }

        .logo-dot {
          color: var(--accent-cyan);
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 6px 12px;
          border-radius: var(--radius-full);
          backdrop-filter: blur(12px);
        }

        .nav-link {
          position: relative;
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: var(--radius-full);
          transition: all 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-white);
        }

        .nav-link.active {
          color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.12);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .icon-btn:hover {
          color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
          border-color: rgba(6, 182, 212, 0.3);
          transform: translateY(-2px);
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-main);
          cursor: pointer;
          padding: 6px;
        }

        .mobile-drawer {
          position: absolute;
          top: 100%;
          left: 16px;
          right: 16px;
          margin-top: 8px;
          padding: 20px;
          border-radius: 16px;
          background: rgba(15, 23, 42, 0.98);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.7);
        }

        .mobile-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .mobile-link {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 1rem;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 10px;
          text-align: center;
          transition: all 0.2s;
        }

        .mobile-link:hover, .mobile-link.active {
          color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
        }

        .mobile-drawer-cta {
          margin-top: 12px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .mobile-socials-row {
          display: flex;
          gap: 10px;
          width: 100%;
          margin-bottom: 10px;
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .desktop-only {
            display: none !important;
          }
          .mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            padding: 0 16px;
          }
          .logo-text {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
