import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Terminal, CheckCircle2, Copy, FileText, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentTagline = personalInfo.taglines[taglineIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTagline) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % personalInfo.taglines.length);
      } else {
        const nextText = isDeleting
          ? currentTagline.substring(0, displayText.length - 1)
          : currentTagline.substring(0, displayText.length + 1);
        setDisplayText(nextText);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="section-container hero-container">
        {/* Left Column: Intro & Action */}
        <div className="hero-content">
          {/* Status Badge */}
          <div className="status-badge-container">
            <span className="status-indicator">
              <span className="status-pulse"></span>
              <span className="status-dot"></span>
            </span>
            <span className="status-text">{personalInfo.status}</span>
          </div>

          {/* Main Headline */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-name">{personalInfo.name}</span>
          </h1>

          {/* Dynamic Typewriter Title */}
          <div className="hero-typewriter">
            <span className="typewriter-prefix">I am a </span>
            <span className="typewriter-text">{displayText}</span>
            <span className="cursor-blink">|</span>
          </div>

          {/* Bio Description */}
          <p className="hero-description">
            {personalInfo.bio}
          </p>

          {/* CTAs */}
          <div className="hero-buttons">
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-resume-main">
              <FileText size={18} />
              <span>Open PDF Resume</span>
              <ExternalLink size={14} style={{ opacity: 0.8 }} />
            </a>

            <a href="#projects" className="btn btn-secondary">
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <span>Contact Me</span>
              <Sparkles size={16} />
            </a>

            <button 
              onClick={copyEmailToClipboard}
              className="btn btn-outline-glow btn-copy-email"
              title="Copy email address"
            >
              {copiedEmail ? (
                <>
                  <CheckCircle2 size={16} color="#34d399" />
                  <span style={{ color: '#34d399' }}>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="hero-stats-grid">
            {personalInfo.stats.map((stat, idx) => (
              <div key={idx} className="hero-stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Developer Terminal / Showcase Card */}
        <div className="hero-visual">
          <div className="terminal-window glass-panel">
            {/* Terminal Header */}
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="terminal-title">
                <Terminal size={14} />
                <span>bhuvi_engineer.profile.js</span>
              </div>
              <div className="terminal-badge">LIVE</div>
            </div>

            {/* Code Body */}
            <div className="terminal-body">
              <pre>
                <code>
                  <span className="token-keyword">const</span> <span className="token-var">developer</span> = &#123;{'\n'}
                  {'  '}name: <span className="token-string">"{personalInfo.name}"</span>,{'\n'}
                  {'  '}role: <span className="token-string">"Software Engineer"</span>,{'\n'}
                  {'  '}degree: <span className="token-string">"B.E. CSE (2021-2025)"</span>,{'\n'}
                  {'  '}college: <span className="token-string">"K.S. Rangasamy College of Tech"</span>,{'\n'}
                  {'  '}coreSkills: [{'\n'}
                  {'    '}<span className="token-string">"React.js"</span>, <span className="token-string">"Python"</span>, <span className="token-string">"SQL"</span>,{'\n'}
                  {'    '}<span className="token-string">"Power BI / DAX"</span>, <span className="token-string">"Generative AI"</span>{'\n'}
                  {'  '}],{'\n'}
                  {'  '}passion: <span className="token-string">"Building innovative solutions & data pipelines"</span>,{'\n'}
                  {'  '}availability: <span className="token-bool">true</span>{'\n'}
                  &#125;;{'\n'}{'\n'}
                  <span className="token-comment">// Ready to make an impact 🚀</span>{'\n'}
                  <span className="token-func">developer</span>.<span className="token-method">buildSolutions</span>();
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 88vh;
          display: flex;
          align-items: center;
          padding-top: 100px;
          padding-bottom: 40px;
          position: relative;
          width: 100%;
          max-width: 100vw;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 48px;
          align-items: center;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          box-sizing: border-box;
          min-width: 0;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          width: 100%;
          max-width: 100%;
          min-width: 0;
          box-sizing: border-box;
        }

        .status-badge-container {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          padding: 6px 14px;
          border-radius: var(--radius-full);
          margin-bottom: 20px;
          max-width: 100%;
          box-sizing: border-box;
        }

        .status-indicator {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 10px;
          height: 10px;
          flex-shrink: 0;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background-color: var(--accent-emerald);
          border-radius: 50%;
        }

        .status-pulse {
          position: absolute;
          width: 16px;
          height: 16px;
          background-color: rgba(16, 185, 129, 0.5);
          border-radius: 50%;
          animation: pulse-slow 2s infinite;
        }

        .status-text {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          color: #34d399;
          font-weight: 600;
          white-space: nowrap;
        }

        .hero-title {
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -1px;
          margin-bottom: 12px;
          line-height: 1.18;
          color: var(--text-white);
          width: 100%;
          max-width: 100%;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .highlight-name {
          background: linear-gradient(135deg, #ffffff 0%, #38bdf8 50%, #818cf8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline;
        }

        .hero-typewriter {
          font-size: 1.45rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 18px;
          min-height: 2.2rem;
          line-height: 1.45;
          display: block;
          width: 100%;
          max-width: 100%;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .typewriter-prefix {
          white-space: nowrap;
          color: var(--text-muted);
        }

        .typewriter-text {
          color: var(--accent-cyan);
          font-family: var(--font-mono);
          font-weight: 700;
          display: inline;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .cursor-blink {
          color: var(--accent-cyan);
          display: inline-block;
          margin-left: 2px;
          animation: pulse-slow 0.8s infinite;
          font-weight: 300;
        }

        .hero-description {
          font-size: 1.05rem;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 32px;
          max-width: 580px;
          width: 100%;
          box-sizing: border-box;
          word-break: break-word;
          overflow-wrap: break-word;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 40px;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
        }

        .hero-buttons .btn {
          box-sizing: border-box;
          max-width: 100%;
        }

        .hero-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .hero-stat-card {
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          min-width: 0;
        }

        .stat-value {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--text-white);
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-dim);
          font-weight: 500;
        }

        /* Terminal Window */
        .hero-visual {
          position: relative;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .terminal-window {
          position: relative;
          background: rgba(10, 15, 29, 0.9);
          border: 1px solid rgba(56, 189, 248, 0.2);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-glow-cyan), 0 25px 50px -12px rgba(0, 0, 0, 0.7);
          text-align: left !important;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .terminal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: rgba(15, 23, 42, 0.8);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          text-align: left !important;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
        }

        .terminal-dots {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }

        .dot {
          width: 11px;
          height: 11px;
          border-radius: 50%;
        }

        .dot.red { background-color: #ef4444; }
        .dot.yellow { background-color: #f59e0b; }
        .dot.green { background-color: #10b981; }

        .terminal-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .terminal-badge {
          font-size: 0.7rem;
          font-family: var(--font-mono);
          background: rgba(6, 182, 212, 0.15);
          color: #38bdf8;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .terminal-body {
          padding: 20px 16px;
          font-family: var(--font-mono) !important;
          font-size: 0.86rem;
          line-height: 1.65;
          overflow-x: auto;
          text-align: left !important;
          direction: ltr !important;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
          min-width: 0;
        }

        .terminal-body pre {
          text-align: left !important;
          margin: 0;
          padding: 0;
          font-family: var(--font-mono) !important;
          white-space: pre !important;
          display: block;
          direction: ltr !important;
          max-width: 100%;
          min-width: 0;
        }

        .terminal-body code {
          text-align: left !important;
          font-family: var(--font-mono) !important;
          display: block;
          white-space: pre !important;
          direction: ltr !important;
          min-width: 0;
        }

        .token-keyword { color: #f43f5e; font-weight: 600; }
        .token-var { color: #38bdf8; }
        .token-string { color: #34d399; }
        .token-bool { color: #fbbf24; font-weight: 600; }
        .token-comment { color: #64748b; font-style: italic; }
        .token-func { color: #818cf8; }
        .token-method { color: #38bdf8; }

        @media (max-width: 980px) {
          .hero-section {
            min-height: auto;
            display: block;
            padding-top: 95px;
            padding-bottom: 40px;
            width: 100%;
            max-width: 100%;
          }
          .hero-container {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 36px;
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            min-width: 0;
          }
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .status-badge-container {
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 16px;
          }
          .hero-title {
            font-size: clamp(1.8rem, 5.5vw, 2.5rem);
            text-align: center;
          }
          .hero-typewriter {
            font-size: clamp(1.05rem, 4vw, 1.25rem);
            text-align: center;
            width: 100%;
            margin-bottom: 16px;
          }
          .hero-description {
            margin-left: auto;
            margin-right: auto;
            text-align: center;
            font-size: 0.96rem;
            margin-bottom: 26px;
            width: 100%;
            max-width: 100%;
          }
          .hero-buttons {
            display: flex;
            flex-direction: column;
            width: 100%;
            max-width: 100%;
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 30px;
            gap: 12px;
          }
          .hero-buttons .btn {
            width: 100%;
            max-width: 100%;
            justify-content: center;
          }
          .hero-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px;
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            padding-top: 20px;
            min-width: 0;
          }
          .hero-stat-card {
            align-items: center;
            text-align: center;
            padding: 14px 10px;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: var(--radius-md);
            min-width: 0;
            width: 100%;
          }
          .hero-visual {
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            min-width: 0;
          }
        }

        @media (max-width: 540px) {
          .hero-section {
            padding-top: 88px;
            padding-bottom: 30px;
            width: 100%;
            max-width: 100%;
          }
          .hero-container {
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .hero-content {
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .status-badge-container {
            padding: 5px 12px;
            margin-bottom: 14px;
          }
          .status-text {
            font-size: 0.76rem;
          }
          .hero-title {
            font-size: clamp(1.55rem, 6.5vw, 1.95rem);
            text-align: center;
            line-height: 1.25;
            margin-bottom: 10px;
            width: 100%;
          }
          .hero-typewriter {
            font-size: clamp(0.92rem, 3.8vw, 1.05rem);
            min-height: 2.2rem;
            line-height: 1.4;
            text-align: center;
            margin-bottom: 14px;
            width: 100%;
          }
          .hero-description {
            font-size: 0.88rem;
            margin-bottom: 20px;
            text-align: center;
            line-height: 1.55;
            width: 100%;
          }
          .hero-buttons {
            display: flex;
            flex-direction: column;
            width: 100%;
            max-width: 100%;
            gap: 10px;
            margin: 0 auto 24px;
          }
          .hero-buttons .btn {
            width: 100%;
            max-width: 100%;
            justify-content: center;
            padding: 12px 14px;
            font-size: 0.88rem;
            box-sizing: border-box;
          }
          .hero-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 10px;
            padding-top: 16px;
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .stat-value {
            font-size: 1.25rem;
          }
          .stat-label {
            font-size: 0.72rem;
          }
          .hero-visual {
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .terminal-window {
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
          .terminal-header {
            padding: 10px 12px;
          }
          .terminal-title {
            font-size: 0.72rem;
          }
          .terminal-body {
            padding: 14px 10px;
            font-size: 0.74rem;
            line-height: 1.5;
            width: 100%;
            max-width: 100%;
            min-width: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
