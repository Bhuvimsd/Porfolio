import React from 'react';
import { Award, CheckCircle2, ShieldCheck, ExternalLink, BarChart3, Bot, Database, FileCode2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

const getCertIcon = (iconName) => {
  switch (iconName) {
    case 'BarChart3':
      return <BarChart3 size={24} color="#34d399" />;
    case 'Bot':
      return <Bot size={24} color="#c084fc" />;
    case 'Database':
      return <Database size={24} color="#38bdf8" />;
    case 'FileCode2':
      return <FileCode2 size={24} color="#818cf8" />;
    default:
      return <Award size={24} color="#38bdf8" />;
  }
};

const Certifications = () => {
  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <ShieldCheck size={14} />
            <span>Accreditations</span>
          </div>
          <h2 className="section-title">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="section-subtitle">
            Professional certifications and intensive training programs completed across Data Analytics, AI, Relational Databases, and Python.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="certs-grid">
          {certificationsData.map((cert, index) => (
            <div key={index} className="glass-card cert-card">
              <div className="cert-card-top">
                <div className="cert-icon-wrapper">
                  {getCertIcon(cert.icon)}
                </div>
                <div className="cert-verified-badge">
                  <CheckCircle2 size={13} color="#10b981" />
                  <span>Verified</span>
                </div>
              </div>

              <div className="cert-content">
                <span className="cert-tag">{cert.tag}</span>
                <h3 className="cert-title">{cert.title}</h3>
                
                <div className="cert-meta-row">
                  <span className="cert-issuer">Issued by: <strong>{cert.issuer}</strong></span>
                  <span className="cert-duration">{cert.duration}</span>
                </div>

                <p className="cert-desc">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .certifications-section {
          position: relative;
        }

        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
          gap: 24px;
        }

        .cert-card {
          display: flex;
          flex-direction: column;
          padding: 26px;
        }

        .cert-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .cert-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cert-verified-badge {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          color: #34d399;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 3px 8px;
          border-radius: var(--radius-full);
        }

        .cert-tag {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--accent-cyan);
          font-weight: 600;
          margin-bottom: 6px;
        }

        .cert-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 12px;
          line-height: 1.35;
        }

        .cert-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-bottom: 14px;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .cert-issuer strong {
          color: var(--text-white);
        }

        .cert-duration {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-dim);
          background: rgba(255, 255, 255, 0.04);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .cert-desc {
          font-size: 0.86rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .certs-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
            gap: 16px;
          }
          .cert-card {
            padding: 20px 16px;
          }
          .cert-title {
            font-size: 1.08rem;
          }
          .cert-meta-row {
            flex-wrap: wrap;
            gap: 6px;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
