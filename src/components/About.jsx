import React from 'react';
import {
  GraduationCap,
  Folder,
  Trophy,
  Target,
  BookOpen,
  Flag,
  Calendar,
  Hourglass,
  User,
  ArrowRight,
  Code
} from 'lucide-react';
import aboutAvatar from '../assets/about_moumi_desk.jpg';
import './About.css';

export default function About() {
  const infoCards = [
    {
      title: 'Education',
      icon: GraduationCap,
      watermark: GraduationCap,
      highlight: 'B.Tech',
      subtitle: 'Computer Science Engineering',
      type: 'education',
      details: [
        { icon: Calendar, text: 'Started in 2024' },
        { icon: Hourglass, text: 'Currently 3rd Year' }
      ],
      class: 'edu-card'
    },
    {
      title: 'Projects',
      icon: Folder,
      watermark: Code,
      highlight: '15+',
      subtitle: 'Real-world Projects',
      type: 'projects',
      tags: ['Machine Learning', 'AI', 'Full Stack'],
      class: 'proj-card'
    },
    {
      title: 'Internship',
      icon: Trophy,
      watermark: Trophy,
      highlight: 'Completed in 2026',
      type: 'internship',
      description: 'Worked on practical software development and AI-related technologies while gaining industry experience.',
      class: 'intern-card'
    },
    {
      title: 'Focus Areas',
      icon: Target,
      watermark: Target,
      type: 'list',
      list: ['Data Science', 'Machine Learning', 'Artificial Intelligence', 'Full Stack Development'],
      class: 'focus-card'
    },
    {
      title: 'Currently Learning',
      icon: BookOpen,
      watermark: BookOpen,
      type: 'list',
      list: ['Deep Learning', 'Generative AI', 'MLOps', 'Large Language Models', 'Agentic AI'],
      class: 'learning-card'
    },
    {
      title: 'Career Goal',
      icon: Flag,
      watermark: Flag,
      highlight: 'Become a',
      type: 'list',
      list: ['Data Scientist', 'AI Researcher', 'Full Stack Developer'],
      class: 'career-card'
    }
  ];

  const techStack = [
    'Python', 'Java', 'C', 'React', 'Next.js', 'Node.js', 'Flask',
    'MongoDB', 'MySQL', 'Git', 'GitHub', 'VS Code', 'Tailwind CSS',
    'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'Matplotlib', 'Power BI'
  ];

  const timelineEvents = [
    {
      year: '2024',
      title: 'Started B.Tech in CSE',
      desc: 'Built a strong foundation in programming with C, Python, Java, Data Structures, HTML, CSS, and JavaScript while developing logical thinking and problem-solving skills.'
    },
    {
      year: '2025',
      title: 'Full Stack & Machine Learning',
      desc: 'Built responsive web applications using React, Flask, MongoDB, and explored Data Science with Pandas, NumPy, Scikit-learn, and predictive machine learning models.'
    },
    {
      year: '2026',
      title: 'Internship & Real-world Projects',
      desc: 'Gained practical industry experience by working on software development, AI, Data Science, and Full Stack technologies while improving teamwork, development workflow, and professional skills.'
    },
    {
      year: 'Future',
      title: 'Aspiring AI Professional',
      desc: 'Become a Data Scientist, AI Researcher, and Full Stack Developer. Build intelligent AI-powered products, contribute to impactful research, and develop innovative technologies.'
    }
  ];

  return (
    <section id="about" className="about-section">
      {/* Decorative Background Waves & Dot Grids */}
      <div className="about-wave wave-top-left" aria-hidden="true"></div>
      <div className="about-wave wave-top-right" aria-hidden="true"></div>
      <div className="about-wave wave-bottom-right" aria-hidden="true"></div>
      <div className="about-wave wave-bottom-left" aria-hidden="true"></div>
      <div className="about-dots dots-left" aria-hidden="true"></div>
      <div className="about-dots dots-right" aria-hidden="true"></div>

      <div className="about-inner">
        {/* About Me Pill Heading */}
        <div className="about-header-wrap">
          <span className="about-header-line left" aria-hidden="true"></span>
          <div className="about-pill-badge">
            <span className="about-pill-icon" aria-hidden="true">
              <User size={18} />
            </span>
            <h2 className="about-pill-title">About Me</h2>
          </div>
          <span className="about-header-line right" aria-hidden="true"></span>
        </div>

        {/* Main 2-Column Intro */}
        <div className="about-container">
          {/* Left Side: Desk Portrait with Floating Tech Badges */}
          <div className="about-graphic">
            <div className="about-avatar-stage">
              <div className="about-avatar-glow" aria-hidden="true"></div>

              <div className="about-sparkle" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="about-avatar-frame">
                <img src={aboutAvatar} alt="Moumi Dey working on laptop" className="about-avatar" />
              </div>

              {/* Floating Environment Tags */}
              <div className="env-tag t-ai">AI</div>
              <div className="env-tag t-ml">Machine Learning</div>
              <div className="env-tag t-ds">Data Science</div>
              <div className="env-tag t-py">Python</div>
              <div className="env-tag t-re">React</div>
            </div>
          </div>

          {/* Right Side: Bio Copy */}
          <div className="about-content">
            <h3 className="about-main-heading">
              Turning Data into <span className="about-highlight-gradient">Intelligent Solutions</span>
            </h3>
            <div className="about-text-paragraphs">
              <p className="about-para para-highlight">Hi, I&rsquo;m Moumi Dey.</p>
              <p className="about-para">
                I&rsquo;m a passionate B.Tech student with a strong interest in Data Science, Machine Learning, and Artificial Intelligence. I enjoy solving real-world problems using data and continuously improving my analytical skills.
              </p>
              <p className="about-para">
                Currently, I&rsquo;m expanding my knowledge in Python, SQL, Machine Learning, and Data Analysis while building practical projects to strengthen my technical expertise.
              </p>
              <p className="about-para">
                My goal is to become a skilled Data Scientist and create intelligent, data-driven solutions that make a meaningful impact.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Vibrant Gradient Cards Grid */}
        <div className="about-cards-grid">
          {infoCards.map((card) => {
            const Icon = card.icon;
            const Watermark = card.watermark;
            return (
              <div key={card.title} className={`info-card ${card.class}`}>
                {Watermark && <Watermark className="card-watermark" />}

                <div className="card-title-container">
                  <div className="card-title-icon-wrapper">
                    <Icon size={20} />
                  </div>
                  <h4 className="card-title-text">{card.title}</h4>
                </div>

                <div className="info-card-body">
                  {card.highlight && (
                    <div className="card-highlight">{card.highlight}</div>
                  )}

                  {card.subtitle && (
                    <div className="card-subtitle-bold">{card.subtitle}</div>
                  )}

                  {card.type === 'education' && card.details && (
                    <div className="card-details-container">
                      {card.details.map((detail) => {
                        const DetailIcon = detail.icon;
                        return (
                          <div key={detail.text} className="card-detail-badge">
                            <DetailIcon size={14} />
                            <span>{detail.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {card.type === 'projects' && card.tags && (
                    <div className="card-tags-grid">
                      {card.tags.map((tag) => (
                        <span key={tag} className="card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {card.type === 'internship' && card.description && (
                    <p className="card-description-small">
                      {card.description}
                    </p>
                  )}

                  {card.type === 'list' && card.list && (
                    <ul className="card-list">
                      {card.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <span className="card-arrow-circle" aria-hidden="true">
                  <ArrowRight size={17} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Tech Stack Grid */}
        <div className="about-tech-stack-section">
          <h3 className="tech-stack-title">Technical Expertise</h3>
          <div className="tech-badges-grid">
            {techStack.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* My Journey Timeline */}
        <div className="about-journey-section">
          <h3 className="journey-title">My Professional Journey</h3>

          <div className="timeline-container">
            <div className="timeline-track"></div>
            <div className="timeline-events">
              {timelineEvents.map((evt, i) => (
                <div key={evt.year} className="timeline-event">
                  <div className="timeline-node-wrapper">
                    <div className="timeline-node">
                      <span className="node-year">{evt.year}</span>
                    </div>
                  </div>
                  <div className="timeline-event-card glass-card">
                    <h4 className="event-heading">{evt.title}</h4>
                    <p className="event-description">{evt.desc}</p>
                  </div>
                  {i < timelineEvents.length - 1 && (
                    <div className="timeline-connector-arrow">&rarr;</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="journey-cta">
            <a href="#contact" className="btn-journey-outlined">
              Explore My Journey <span className="arrow">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
