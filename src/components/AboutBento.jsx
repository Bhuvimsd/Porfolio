import React from 'react';
import { GraduationCap, Award, Compass, Video, Users, Sparkles, BrainCircuit, CheckCircle } from 'lucide-react';
import { educationData, extracurricularsData } from '../data/portfolioData';

const AboutBento = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Compass size={14} />
            <span>Discover My Background</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me & My Journey</span>
          </h2>
          <p className="section-subtitle">
            A Computer Science graduate combining solid analytical engineering with real-world web development, data visualization, and AI capabilities.
          </p>
        </div>

        {/* Bento Column Layout (Tight Fit - No Extra Dead Space) */}
        <div className="bento-layout">
          {/* Column 1: Engineering Mindset & Leadership */}
          <div className="bento-column">
            {/* Card 1: Core Engineering Philosophy */}
            <div className="glass-card bento-card bento-philosophy">
              <div className="bento-icon-wrapper">
                <BrainCircuit size={24} color="#38bdf8" />
              </div>
              <h3 className="bento-card-title">Engineering Mindset & Approach</h3>
              <p className="bento-card-desc">
                I believe in building software that doesn't just run, but delivers clear, measurable value. With a strong background in computer science fundamentals, I bridge the gap between <strong>intuitive frontend applications (React)</strong>, <strong>reliable database architectures (SQL)</strong>, and <strong>actionable data intelligence (Power BI)</strong>.
              </p>

              <div className="philosophy-pills">
                <div className="pill-item">
                  <CheckCircle size={16} color="#10b981" />
                  <span>Analytical Problem Solver</span>
                </div>
                <div className="pill-item">
                  <CheckCircle size={16} color="#10b981" />
                  <span>Clean & Maintainable Code</span>
                </div>
                <div className="pill-item">
                  <CheckCircle size={16} color="#10b981" />
                  <span>Data-Driven Decision Making</span>
                </div>
                <div className="pill-item">
                  <CheckCircle size={16} color="#10b981" />
                  <span>Fast Learner & Adaptable</span>
                </div>
              </div>
            </div>

            {/* Card 2: Leadership & Extracurriculars */}
            <div className="glass-card bento-card bento-activities">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper amber">
                  <Users size={22} color="#fbbf24" />
                </div>
                <span className="badge badge-amber">Leadership & Media</span>
              </div>

              <h3 className="bento-card-title">Extracurricular Impact</h3>
              
              <div className="activity-cards-subgrid">
                {extracurricularsData.map((act, index) => (
                  <div key={index} className="sub-activity-card">
                    <div className="sub-activity-top">
                      {index === 0 ? <Users size={16} color="#fbbf24" /> : <Video size={16} color="#fbbf24" />}
                      <strong>{act.role}</strong>
                    </div>
                    <span className="sub-activity-org">{act.organization}</span>
                    <p className="sub-activity-desc">{act.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Higher Education & Schooling */}
          <div className="bento-column">
            {/* Card 3: Primary Education Spotlight */}
            <div className="glass-card bento-card bento-education">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper emerald">
                  <GraduationCap size={24} color="#34d399" />
                </div>
                <span className="badge badge-emerald">2021 – 2025</span>
              </div>

              <h3 className="bento-card-title">{educationData[0].degree}</h3>
              <p className="institution-name">{educationData[0].institution}</p>
              
              <div className="grade-badge">
                <span className="grade-label">Academic Score:</span>
                <span className="grade-val">{educationData[0].grade}</span>
              </div>

              <ul className="bento-list">
                {educationData[0].highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            {/* Card 4: Schooling & Academic Roots */}
            <div className="glass-card bento-card bento-schooling">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper purple">
                  <Award size={22} color="#c084fc" />
                </div>
                <span className="badge badge-purple">Foundations</span>
              </div>

              <h4 className="school-heading">Schooling Excellence</h4>
              <div className="school-timeline">
                <div className="school-item">
                  <div className="school-header-row">
                    <span className="school-grade-title">HSC (Class XII)</span>
                    <span className="school-score">81.58%</span>
                  </div>
                  <p className="school-meta">Sri Raghavendra Matric Hr Sec School (2020 – 2021)</p>
                </div>

                <div className="school-divider"></div>

                <div className="school-item">
                  <div className="school-header-row">
                    <span className="school-grade-title">SSLC (Class X)</span>
                    <span className="school-score">75.00%</span>
                  </div>
                  <p className="school-meta">Sri Raghavendra Matric Hr Sec School (2018 – 2019)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
        }

        .bento-layout {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 24px;
          align-items: start;
        }

        .bento-column {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .bento-card {
          display: flex;
          flex-direction: column;
        }

        .bento-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .bento-icon-wrapper.emerald {
          background: rgba(16, 185, 129, 0.12);
          border-color: rgba(16, 185, 129, 0.25);
        }

        .bento-icon-wrapper.purple {
          background: rgba(139, 92, 246, 0.12);
          border-color: rgba(139, 92, 246, 0.25);
        }

        .bento-icon-wrapper.amber {
          background: rgba(245, 158, 11, 0.12);
          border-color: rgba(245, 158, 11, 0.25);
        }

        .bento-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .bento-card-header .bento-icon-wrapper {
          margin-bottom: 0;
        }

        .bento-card-title {
          font-size: 1.35rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .bento-card-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.65;
          margin-bottom: 20px;
        }

        .philosophy-pills {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .pill-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          color: var(--text-main);
          font-weight: 500;
        }

        .institution-name {
          color: var(--accent-cyan);
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 12px;
        }

        .grade-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 6px 12px;
          border-radius: var(--radius-md);
          margin-bottom: 16px;
        }

        .grade-label {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .grade-val {
          font-family: var(--font-mono);
          font-weight: 700;
          color: #34d399;
          font-size: 0.95rem;
        }

        .bento-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bento-list li {
          position: relative;
          padding-left: 18px;
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.5;
        }

        .bento-list li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--accent-emerald);
          font-size: 1.2rem;
          line-height: 1;
        }

        .school-heading {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .school-timeline {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .school-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }

        .school-grade-title {
          font-weight: 600;
          font-size: 0.92rem;
          color: var(--text-white);
        }

        .school-score {
          font-family: var(--font-mono);
          font-size: 0.88rem;
          font-weight: 700;
          color: #c084fc;
        }

        .school-meta {
          font-size: 0.82rem;
          color: var(--text-dim);
        }

        .school-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.06);
        }

        .activity-cards-subgrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
          margin-top: 10px;
        }

        .sub-activity-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-md);
          padding: 14px;
        }

        .sub-activity-top {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          color: var(--text-white);
          margin-bottom: 4px;
        }

        .sub-activity-org {
          display: inline-block;
          font-size: 0.78rem;
          color: #fbbf24;
          font-family: var(--font-mono);
          font-weight: 600;
          margin-bottom: 6px;
        }

        .sub-activity-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.45;
        }

        @media (max-width: 900px) {
          .bento-layout {
            grid-template-columns: 1fr;
            max-width: 640px;
            margin: 0 auto;
          }
          .philosophy-pills {
            grid-template-columns: 1fr;
          }
          .activity-cards-subgrid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 540px) {
          .bento-card {
            padding: 20px 16px;
          }
          .bento-card-title {
            font-size: 1.18rem;
          }
          .bento-card-desc {
            font-size: 0.9rem;
          }
          .pill-item {
            padding: 8px 10px;
            font-size: 0.82rem;
          }
          .grade-badge {
            width: 100%;
            justify-content: space-between;
          }
          .school-header-row {
            flex-direction: row;
            justify-content: space-between;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutBento;
