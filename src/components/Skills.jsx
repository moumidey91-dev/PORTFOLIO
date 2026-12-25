import React, { useEffect, useRef, useState } from 'react';
import { Code2, Waves } from 'lucide-react';
import './Skills.css';

const ReactIcon = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">
    <circle cx="24" cy="24" r="3.6" fill="#22d3ee" />
    <g stroke="#22d3ee" strokeWidth="2.5" fill="none">
      <ellipse cx="24" cy="24" rx="18" ry="7" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
    </g>
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">
    <path fill="#3776AB" d="M23.9 4c-5.1 0-8.4 2.2-8.4 5.9v4.3h8.6v1.5H12.2C8.3 15.7 5 18.7 5 24.1c0 5.4 2.8 8.3 6.9 8.3h3.3v-4.8c0-4.3 3.4-7.8 7.8-7.8h8.6c2.6 0 4.6-2.1 4.6-4.7V9.9C36.2 6.2 31.3 4 23.9 4zm-4.5 3.6c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8-1.8-.8-1.8-1.8.8-1.8 1.8-1.8z" />
    <path fill="#FFD43B" d="M24.1 44c5.1 0 8.4-2.2 8.4-5.9v-4.3h-8.6v-1.5h11.9c3.9 0 7.2-3 7.2-8.4 0-5.4-2.8-8.3-6.9-8.3h-3.3v4.8c0 4.3-3.4 7.8-7.8 7.8h-8.6c-2.6 0-4.6 2.1-4.6 4.7v5.2C11.8 41.8 16.7 44 24.1 44zm4.5-3.6c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z" />
  </svg>
);

const AIChipIcon = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">
    <g stroke="#a855f7" strokeWidth="2.4" strokeLinecap="round">
      <line x1="18" y1="7" x2="18" y2="12" />
      <line x1="24" y1="7" x2="24" y2="12" />
      <line x1="30" y1="7" x2="30" y2="12" />
      <line x1="18" y1="36" x2="18" y2="41" />
      <line x1="24" y1="36" x2="24" y2="41" />
      <line x1="30" y1="36" x2="30" y2="41" />
      <line x1="7" y1="18" x2="12" y2="18" />
      <line x1="7" y1="24" x2="12" y2="24" />
      <line x1="7" y1="30" x2="12" y2="30" />
      <line x1="36" y1="18" x2="41" y2="18" />
      <line x1="36" y1="24" x2="41" y2="24" />
      <line x1="36" y1="30" x2="41" y2="30" />
    </g>
    <rect x="12" y="12" width="24" height="24" rx="5" fill="rgba(168,85,247,0.18)" stroke="#c084fc" strokeWidth="2.4" />
    <text x="24" y="29" textAnchor="middle" fill="#e9d5ff" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">AI</text>
  </svg>
);

const MongoIcon = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">
    <path fill="#10b981" d="M24.5 4C19.2 12.2 15 19.3 15 26.8c0 6.8 4.4 12.2 8.3 14.3L24 44l1.1-2.9c3.9-2.1 8.4-7.5 8.4-14.3C33.5 19.3 29.7 12.2 24.5 4z" />
    <path fill="#d1fae5" d="M24.5 12v29c0 0-.2 2-.5 3l1.1-2.9V12z" opacity="0.6" />
    <path fill="#34d399" d="M24.5 4v37.1c3.9-2.1 9-7.5 9-14.3C33.5 19.3 29.7 12.2 24.5 4z" opacity="0.55" />
  </svg>
);

const MySQLIcon = () => (
  <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">
    <path
      d="M8 14c4-2 9 1 13 6 3 4 7 6 11 11 1.6 2 3.2 4 5.5 4.8-2-.2-4-.9-5.8-2.2-1.8 1.1-3.8 1.4-5.4.8 1.8-1 2.7-2.6 2.8-4.5-3.4-2.5-6.6-5.2-9.8-8.2-2.2-2-4.6-4.1-7.4-4.7-1.4-.3-2.9-.2-3.9.4.8-1.4 1.6-2.5 0-3.4z"
      fill="none"
      stroke="#38bdf8"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M18 22c2 1 3 3 4 5" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="14.5" cy="17.2" r="1.5" fill="#38bdf8" />
  </svg>
);

const FigmaIcon = () => (
  <svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">
    <path fill="#f24e1e" d="M18 6h6v12h-6a6 6 0 0 1 0-12z" />
    <path fill="#ff7262" d="M24 6h6a6 6 0 0 1 0 12h-6V6z" />
    <path fill="#a259ff" d="M18 18h6v12h-6a6 6 0 0 1 0-12z" />
    <path fill="#1abcfe" d="M30 18a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" />
    <path fill="#0acf83" d="M18 30h6v6a6 6 0 1 1-6-6z" />
  </svg>
);

const CSSIcon = () => (
  <svg viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">
    <path fill="#2563eb" d="M9 6h30l-2.7 30.2L24 41l-12.3-4.8L9 6z" />
    <path fill="#38bdf8" d="M24 9v29.3l9.9-3.9L36.1 9H24z" opacity="0.45" />
    <path
      fill="#ffffff"
      d="M15.6 15h16.8l-.6 6.2H20.8l.4 4.1h10.2l-.9 8.2-6.5 2.1-6.5-2.1-.4-4.5h4.1l.2 2 2.6.9 2.6-.9.4-3.7H17.2l-.9-10.3-.7-2z"
    />
  </svg>
);

const JavaIcon = () => (
  <svg viewBox="0 0 48 48" width="32" height="32" aria-hidden="true">
    <path d="M21 8c2 2.8-2.4 5-.2 8.2 1.2 1.7.8 3.2-.8 4.8" fill="none" stroke="#fb923c" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M27.5 7c2.4 3.4-2.8 5.6-.4 9.2 1.4 2 .9 3.6-1 5" fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M14 26h17v6a8.5 8.5 0 0 1-17 0v-6z" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M31 27.5h3.2a3.5 3.5 0 0 1 0 7H31" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M12 40c5.5 2.4 16.5 2.4 22 0" fill="none" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  const skillsData = [
    {
      name: 'React',
      level: 95,
      key: 'react',
      barGradient: 'linear-gradient(90deg, #06b6d4 0%, #22d3ee 65%, #a5f3fc 100%)',
      glow: 'rgba(34, 211, 238, 0.55)',
      renderIcon: () => <ReactIcon />
    },
    {
      name: 'Python',
      level: 90,
      key: 'python',
      barGradient: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 70%, #fef08a 100%)',
      glow: 'rgba(251, 191, 36, 0.5)',
      renderIcon: () => <PythonIcon />
    },
    {
      name: 'Machine Learning & AI',
      level: 85,
      key: 'ml',
      barGradient: 'linear-gradient(90deg, #7c3aed 0%, #c026d3 60%, #f472b6 100%)',
      glow: 'rgba(217, 70, 239, 0.52)',
      renderIcon: () => <AIChipIcon />
    },
    {
      name: 'MongoDB',
      level: 80,
      key: 'mongo',
      barGradient: 'linear-gradient(90deg, #059669 0%, #22c55e 68%, #86efac 100%)',
      glow: 'rgba(34, 197, 94, 0.5)',
      renderIcon: () => <MongoIcon />
    },
    {
      name: 'MySQL',
      level: 80,
      key: 'mysql',
      barGradient: 'linear-gradient(90deg, #0284c7 0%, #38bdf8 72%, #bae6fd 100%)',
      glow: 'rgba(56, 189, 248, 0.52)',
      renderIcon: () => <MySQLIcon />
    },
    {
      name: 'Figma',
      level: 90,
      key: 'figma',
      barGradient: 'linear-gradient(90deg, #a855f7 0%, #ec4899 48%, #fb923c 100%)',
      glow: 'rgba(236, 72, 153, 0.5)',
      renderIcon: () => <FigmaIcon />
    },
    {
      name: 'CSS',
      level: 85,
      key: 'css',
      barGradient: 'linear-gradient(90deg, #3b82f6 0%, #a855f7 60%, #f472b6 100%)',
      glow: 'rgba(168, 85, 247, 0.52)',
      renderIcon: () => <CSSIcon />
    },
    {
      name: 'Java',
      level: 75,
      key: 'java',
      barGradient: 'linear-gradient(90deg, #f59e0b 0%, #fb923c 55%, #f43f5e 100%)',
      glow: 'rgba(249, 115, 22, 0.5)',
      renderIcon: () => <JavaIcon />
    },
    {
      name: 'Flux',
      level: 80,
      key: 'flux',
      barGradient: 'linear-gradient(90deg, #6366f1 0%, #a855f7 52%, #22d3ee 100%)',
      glow: 'rgba(34, 211, 238, 0.5)',
      renderIcon: () => <Waves size={28} color="#a78bfa" strokeWidth={2.6} />
    }
  ];

  useEffect(() => {
    const node = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (node) {
      observer.observe(node);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      {/* Decorative Corner Waves & Dot Grids */}
      <div className="skills-wave wave-skills-tl" aria-hidden="true"></div>
      <div className="skills-wave wave-skills-br" aria-hidden="true"></div>
      <div className="skills-corner-glow glow-skills-tr" aria-hidden="true"></div>
      <div className="skills-corner-glow glow-skills-bl" aria-hidden="true"></div>
      <div className="skills-dots dots-skills-tr" aria-hidden="true"></div>
      <div className="skills-dots dots-skills-bl" aria-hidden="true"></div>

      <div className="skills-inner">
        {/* Header Pill */}
        <div className="skills-header-wrap">
          <div className="skills-pill-row">
            <span className="skills-header-line left" aria-hidden="true"></span>
            <div className="skills-pill-badge">
              <span className="skills-pill-spark" aria-hidden="true"></span>
              <span className="skills-pill-icon" aria-hidden="true">
                <Code2 size={20} />
              </span>
              <h2 className="skills-pill-title">My Skills</h2>
            </div>
            <span className="skills-header-line right" aria-hidden="true"></span>
          </div>
          <p className="skills-subtitle">Technologies and frameworks I specialize in</p>
          <span className="skills-subtitle-dash" aria-hidden="true"></span>
        </div>

        {/* 3x3 Neon Glass Skills Grid */}
        <div className="skills-grid">
          {skillsData.map((skill) => (
            <div
              key={skill.key}
              className="skill-card"
              style={{ '--skill-glow': skill.glow }}
            >
              <div className={`skill-icon-circle icon-${skill.key}`}>
                {skill.renderIcon()}
              </div>

              <div className="skill-details">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>

                <div className="skill-bar-container">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: animate ? `${skill.level}%` : '0%',
                      background: skill.barGradient
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
