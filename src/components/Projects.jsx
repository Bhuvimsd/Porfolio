import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Github, CheckCircle, Layers, BarChart3, Home, Package } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Applications' },
    { id: 'data', label: 'BI & Analytics' },
    { id: 'python', label: 'Python & Automation' },
  ];

  const getProjectIcon = (id) => {
    switch (id) {
      case 'sweet-home':
        return <Home size={24} color="#38bdf8" />;
      case 'power-bi-dashboard':
        return <BarChart3 size={24} color="#34d399" />;
      case 'stock-inventory-system':
        return <Package size={24} color="#c084fc" />;
      default:
        return <Layers size={24} color="#38bdf8" />;
    }
  };

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => {
        if (activeFilter === 'web') return p.category.includes('Web');
        if (activeFilter === 'data') return p.category.includes('Analytics') || p.category.includes('BI');
        if (activeFilter === 'python') return p.category.includes('Python');
        return true;
      });

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-title">
            Engineered <span className="gradient-text">Projects & Systems</span>
          </h2>
          <p className="section-subtitle">
            A selection of software engineering projects, data visualization dashboards, and automation tools built to solve real-world challenges.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="project-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card project-card">
              {/* Card Top Info */}
              <div className="project-card-header">
                <div className="project-icon-box">
                  {getProjectIcon(project.id)}
                </div>
                <div className="project-header-meta">
                  <span className="project-badge">{project.badge}</span>
                  <div className="project-action-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link-btn"
                      title="GitHub Repository"
                      aria-label="GitHub Repository"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              {/* Key Highlights Bullet Points */}
              <div className="project-highlights">
                <span className="highlights-heading">Key Features & Architecture:</span>
                <ul className="highlights-list">
                  {project.highlights.map((highlight, hIdx) => (
                    <li key={hIdx}>
                      <CheckCircle size={14} className="highlight-icon" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="project-tech-stack">
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          position: relative;
        }

        .project-filters {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }

        .filter-btn {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          font-family: var(--font-body);
          font-size: 0.88rem;
          font-weight: 600;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .filter-btn:hover {
          color: var(--text-white);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .filter-btn.active {
          color: var(--text-white);
          background: rgba(6, 182, 212, 0.15);
          border-color: var(--accent-cyan);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 28px;
        }

        .project-card {
          display: flex;
          flex-direction: column;
          padding: 30px;
        }

        .project-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .project-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .project-header-meta {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .project-badge {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          font-weight: 700;
          color: #38bdf8;
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.2);
          padding: 4px 10px;
          border-radius: var(--radius-full);
        }

        .project-link-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.2s;
        }

        .project-link-btn:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
          background: rgba(6, 182, 212, 0.1);
          transform: translateY(-2px);
        }

        .project-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-white);
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .project-description {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .project-highlights {
          background: rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: var(--radius-md);
          padding: 16px;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .highlights-heading {
          display: block;
          font-size: 0.78rem;
          font-family: var(--font-mono);
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-dim);
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }

        .highlights-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .highlights-list li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.84rem;
          color: var(--text-main);
          line-height: 1.45;
        }

        .highlight-icon {
          flex-shrink: 0;
          margin-top: 3px;
          color: var(--accent-emerald);
        }

        .project-tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .tech-pill {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 10px;
          border-radius: var(--radius-full);
          transition: all 0.2s;
        }

        .tech-pill:hover {
          color: var(--accent-cyan);
          border-color: rgba(6, 182, 212, 0.3);
          background: rgba(6, 182, 212, 0.08);
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .project-card {
            padding: 20px 16px;
          }
          .project-title {
            font-size: 1.22rem;
          }
          .project-icon-box {
            width: 44px;
            height: 44px;
          }
          .project-highlights {
            padding: 14px 12px;
          }
          .project-header-meta {
            gap: 8px;
          }
          .project-badge {
            font-size: 0.7rem;
            padding: 3px 8px;
          }
          .project-filters {
            margin-bottom: 24px;
          }
          .filter-btn {
            padding: 6px 14px;
            font-size: 0.82rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
