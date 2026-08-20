import React from 'react';
import { Briefcase, Building, Calendar, MapPin, CheckCircle2, ChevronRight, GraduationCap } from 'lucide-react';
import { experienceData, educationData } from '../data/portfolioData';

const ExperienceTimeline = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Briefcase size={14} />
            <span>Career Path</span>
          </div>
          <h2 className="section-title">
            Experience & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-subtitle">
            Hands-on software industry experience combined with rigorous academic training in Computer Science & Engineering.
          </p>
        </div>

        <div className="timeline-layout">
          {/* Work Experience Column */}
          <div className="timeline-column">
            <div className="column-title-row">
              <div className="column-icon-box cyan">
                <Briefcase size={20} color="#38bdf8" />
              </div>
              <h3 className="column-title">Work & Internships</h3>
            </div>

            <div className="timeline-track">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-marker" />
                  <div className="glass-card timeline-card">
                    {/* Header */}
                    <div className="timeline-card-head">
                      <div>
                        <span className="timeline-type-badge">{exp.type}</span>
                        <h4 className="timeline-role">{exp.role}</h4>
                        <div className="company-info-row">
                          <span className="company-name">
                            <Building size={14} />
                            {exp.company}
                          </span>
                          <span className="company-location">
                            <MapPin size={14} />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="timeline-period-badge">
                        <Calendar size={13} />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="timeline-summary">{exp.description}</p>

                    {/* Points */}
                    <ul className="timeline-points">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx}>
                          <CheckCircle2 size={14} className="point-icon" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills Used */}
                    <div className="timeline-skills">
                      {exp.skills.map((sk, sIdx) => (
                        <span key={sIdx} className="exp-skill-tag">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Pathway Column */}
          <div className="timeline-column">
            <div className="column-title-row">
              <div className="column-icon-box emerald">
                <GraduationCap size={20} color="#34d399" />
              </div>
              <h3 className="column-title">Academic Pathway</h3>
            </div>

            <div className="timeline-track">
              {educationData.map((edu, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-marker emerald" />
                  <div className="glass-card timeline-card">
                    {/* Header */}
                    <div className="timeline-card-head">
                      <div>
                        <span className="badge badge-emerald">{edu.grade}</span>
                        <h4 className="timeline-role">{edu.degree}</h4>
                        <p className="institution-text">{edu.institution}</p>
                      </div>

                      <div className="timeline-period-badge">
                        <Calendar size={13} />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="timeline-points edu-points">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx}>
                          <ChevronRight size={14} className="point-icon emerald" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .experience-section {
          position: relative;
        }

        .timeline-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 36px;
        }

        .column-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 28px;
        }

        .column-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .column-icon-box.cyan {
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
        }

        .column-icon-box.emerald {
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .column-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-white);
        }

        .timeline-track {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .timeline-track::before {
          content: '';
          position: absolute;
          top: 15px;
          bottom: 15px;
          left: 7px;
          width: 2px;
          background: linear-gradient(180deg, rgba(6, 182, 212, 0.4) 0%, rgba(99, 102, 241, 0.1) 100%);
        }

        .timeline-item {
          position: relative;
          padding-left: 28px;
        }

        .timeline-marker {
          position: absolute;
          left: 0;
          top: 20px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 3px solid var(--accent-cyan);
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
          z-index: 2;
        }

        .timeline-marker.emerald {
          border-color: var(--accent-emerald);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
        }

        .timeline-card {
          padding: 22px;
        }

        .timeline-card-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
        }

        .timeline-type-badge {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          color: #38bdf8;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          padding: 2px 8px;
          border-radius: var(--radius-full);
          margin-bottom: 6px;
        }

        .timeline-role {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 4px;
        }

        .company-info-row {
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 0.84rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .company-name, .company-location {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .institution-text {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .timeline-period-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.76rem;
          color: var(--text-dim);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }

        .timeline-summary {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.55;
          margin-bottom: 12px;
        }

        .timeline-points {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 14px;
        }

        .timeline-points li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.84rem;
          color: var(--text-main);
          line-height: 1.45;
        }

        .point-icon {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--accent-cyan);
        }

        .point-icon.emerald {
          color: var(--accent-emerald);
        }

        .timeline-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .exp-skill-tag {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: #38bdf8;
          background: rgba(6, 182, 212, 0.08);
          padding: 2px 8px;
          border-radius: 4px;
        }

        @media (max-width: 900px) {
          .timeline-layout {
            grid-template-columns: 1fr;
            max-width: 640px;
            margin: 0 auto;
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .timeline-card {
            padding: 18px 14px;
          }
          .timeline-card-head {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
          .timeline-role {
            font-size: 1.05rem;
          }
          .company-info-row {
            flex-wrap: wrap;
            gap: 10px;
          }
          .timeline-item {
            padding-left: 22px;
          }
          .timeline-marker {
            top: 18px;
            width: 14px;
            height: 14px;
          }
          .timeline-track::before {
            left: 6px;
          }
        }
      `}</style>
    </section>
  );
};

export default ExperienceTimeline;
