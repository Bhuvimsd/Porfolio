import React, { useState } from 'react';
import { 
  Code2, FileCode, Layout, Layers, MonitorSmartphone, 
  BarChart3, Sigma, Sparkles, PieChart, Database, 
  Terminal, Server, HardDrive, Binary, Cpu, 
  Bot, GitBranch, Bug, Wrench, FileCode2, Check 
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

// Dynamic Icon Mapping
const iconMap = {
  Code2: <Code2 size={22} color="#38bdf8" />,
  FileCode: <FileCode size={22} color="#38bdf8" />,
  Layout: <Layout size={22} color="#38bdf8" />,
  Layers: <Layers size={22} color="#38bdf8" />,
  MonitorSmartphone: <MonitorSmartphone size={22} color="#38bdf8" />,
  BarChart3: <BarChart3 size={22} color="#34d399" />,
  Sigma: <Sigma size={22} color="#34d399" />,
  Sparkles: <Sparkles size={22} color="#34d399" />,
  PieChart: <PieChart size={22} color="#34d399" />,
  Database: <Database size={22} color="#818cf8" />,
  Terminal: <Terminal size={22} color="#818cf8" />,
  Server: <Server size={22} color="#818cf8" />,
  HardDrive: <HardDrive size={22} color="#818cf8" />,
  Binary: <Binary size={22} color="#818cf8" />,
  Cpu: <Cpu size={22} color="#c084fc" />,
  Bot: <Bot size={22} color="#c084fc" />,
  GitBranch: <GitBranch size={22} color="#fbbf24" />,
  Bug: <Bug size={22} color="#f43f5e" />,
  Wrench: <Wrench size={22} color="#38bdf8" />,
  FileCode2: <FileCode2 size={22} color="#818cf8" />
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all'
    ? skillsData.skills
    : skillsData.skills.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Technical Proficiencies</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of programming languages, modern frameworks, database engines, data analytics tools, and AI engineering practices I leverage.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="skills-tabs">
          {skillsData.categories.map((cat) => (
            <button
              key={cat.id}
              className={`skills-tab-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              {cat.label}
              {activeTab === cat.id && <span className="tab-active-indicator" />}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div 
              key={index} 
              className={`glass-card skill-card ${skill.highlight ? 'highlight-card' : ''}`}
            >
              <div className="skill-card-top">
                <div className="skill-icon-box">
                  {iconMap[skill.icon] || <Code2 size={22} color="#38bdf8" />}
                </div>
                {skill.highlight && (
                  <span className="skill-featured-badge">Core</span>
                )}
              </div>

              <div className="skill-card-content">
                <h4 className="skill-name">{skill.name}</h4>
                <div className="skill-meta-row">
                  <span className="skill-level-tag">{skill.level}</span>
                  <span className="skill-category-tag">{skill.category.toUpperCase()}</span>
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="skill-progress-bar">
                <div 
                  className={`skill-progress-fill ${skill.level === 'Expert' ? 'fill-expert' : skill.level === 'Advanced' ? 'fill-advanced' : 'fill-intermediate'}`} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          position: relative;
        }

        .skills-tabs {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 40px;
        }

        .skills-tab-btn {
          position: relative;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.92rem;
          font-weight: 600;
          padding: 10px 20px;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: all 0.25s ease;
          backdrop-filter: blur(10px);
        }

        .skills-tab-btn:hover {
          color: var(--text-white);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .skills-tab-btn.active {
          color: var(--text-white);
          background: rgba(6, 182, 212, 0.15);
          border-color: var(--accent-cyan);
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.25);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          width: 100%;
        }

        .skill-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 100%;
          box-sizing: border-box;
        }

        .skill-card.highlight-card {
          border-color: rgba(6, 182, 212, 0.35);
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(6, 182, 212, 0.05) 100%);
        }

        .skill-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .skill-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skill-featured-badge {
          font-size: 0.72rem;
          font-family: var(--font-mono);
          font-weight: 700;
          color: #38bdf8;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          padding: 2px 8px;
          border-radius: var(--radius-full);
          text-transform: uppercase;
        }

        .skill-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 4px;
        }

        .skill-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
        }

        .skill-level-tag {
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-category-tag {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-dim);
        }

        .skill-progress-bar {
          height: 5px;
          width: 100%;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 99px;
          overflow: hidden;
          margin-top: 4px;
        }

        .skill-progress-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 0.5s ease;
        }

        .fill-expert {
          width: 95%;
          background: linear-gradient(90deg, #06b6d4, #3b82f6);
        }

        .fill-advanced {
          width: 85%;
          background: linear-gradient(90deg, #10b981, #06b6d4);
        }

        .fill-intermediate {
          width: 70%;
          background: linear-gradient(90deg, #8b5cf6, #3b82f6);
        }

        @media (max-width: 768px) {
          .skills-tabs {
            gap: 8px;
            margin-bottom: 24px;
          }
          .skills-tab-btn {
            padding: 8px 14px;
            font-size: 0.84rem;
          }
          .skills-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
            width: 100% !important;
          }
          .skill-card {
            padding: 14px 12px;
            gap: 10px;
          }
          .skill-name {
            font-size: 0.92rem;
          }
          .skill-icon-box {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 360px) {
          .skills-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
