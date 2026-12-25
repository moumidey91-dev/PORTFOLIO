import React from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import heroDesk from '../assets/hero_moumi_desk.jpg';
import './Hero.css';

const GithubIcon = ({ size = 19 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 19 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <path fill="#3776AB" d="M23.9 4c-5.1 0-8.4 2.2-8.4 5.9v4.3h8.6v1.5H12.2C8.3 15.7 5 18.7 5 24.1c0 5.4 2.8 8.3 6.9 8.3h3.3v-4.8c0-4.3 3.4-7.8 7.8-7.8h8.6c2.6 0 4.6-2.1 4.6-4.7V9.9C36.2 6.2 31.3 4 23.9 4zm-4.5 3.6c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8-1.8-.8-1.8-1.8.8-1.8 1.8-1.8z" />
    <path fill="#FFD43B" d="M24.1 44c5.1 0 8.4-2.2 8.4-5.9v-4.3h-8.6v-1.5h11.9c3.9 0 7.2-3 7.2-8.4 0-5.4-2.8-8.3-6.9-8.3h-3.3v4.8c0 4.3-3.4 7.8-7.8 7.8h-8.6c-2.6 0-4.6 2.1-4.6 4.7v5.2C11.8 41.8 16.7 44 24.1 44zm4.5-3.6c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z" />
  </svg>
);

const ReactIcon = () => (
  <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
    <circle cx="24" cy="24" r="3.6" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="2.4" fill="none">
      <ellipse cx="24" cy="24" rx="18" ry="7" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
    </g>
  </svg>
);

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Full-bleed Corner Gradient Waves */}
      <div className="hero-wave wave-tl" aria-hidden="true"></div>
      <div className="hero-wave wave-br" aria-hidden="true"></div>
      <div className="hero-center-glow" aria-hidden="true"></div>

      {/* Full-width Wooden Desk Continuation Bar flush to bottom */}
      <div className="hero-desk-surface" aria-hidden="true"></div>

      {/* Full-height Left Portrait anchored flush to bottom-left desk */}
      <div className="hero-portrait-anchor">
        <img
          src={heroDesk}
          alt="Moumi Dey working at her desk"
          className="hero-portrait-img"
        />

        {/* Floating Tech Icons positioned over left side of canvas */}
        <div className="hero-tech-float float-code" aria-hidden="true">
          <Code2 size={34} />
        </div>
        <div className="hero-tech-float float-python" aria-hidden="true">
          <PythonIcon />
        </div>
        <div className="hero-tech-float float-react" aria-hidden="true">
          <ReactIcon />
        </div>

        {/* Crisp white sparkle marks beside head */}
        <div className="hero-white-sparkle" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Subtle Paper Plane SVG at Top Right */}
      <svg
        className="hero-paper-plane"
        viewBox="0 0 220 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 94 C44 96, 62 72, 48 56 C36 42, 16 62, 40 74 C76 92, 118 46, 152 38"
          stroke="rgba(196, 181, 253, 0.58)"
          strokeWidth="2.2"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <path
          d="M158 32 L206 12 L182 54 L173 39 L158 32 Z"
          stroke="rgba(221, 214, 254, 0.85)"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(167, 139, 250, 0.14)"
        />
        <path
          d="M206 12 L173 39"
          stroke="rgba(221, 214, 254, 0.72)"
          strokeWidth="1.6"
        />
      </svg>

      {/* Right-Side Content Column */}
      <div className="hero-content-wrap">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I&rsquo;m
            <span className="hero-name-wrap">
              <span className="hero-name-gradient">Moumi Dey</span>
              <svg
                className="hero-name-underline"
                viewBox="0 0 380 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroUnderlineGrad" x1="0" y1="0" x2="380" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ff7a00" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 13C115 2 260 4 376 12"
                  stroke="url(#heroUnderlineGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <div className="hero-roles">
            <span className="role-text">B.Tech CSE Student</span>
            <span className="role-separator">|</span>
            <span className="role-text">Data Scientist</span>
            <span className="role-separator">|</span>
            <span className="role-text">AI &amp; ML Enthusiast</span>
          </div>

          <div className="hero-tagline-block">
            <p className="hero-tagline">
              Turning Ideas into <span className="tagline-highlight">Intelligent Solutions</span>
            </p>
            <p className="hero-motto">Code &bull; Learn &bull; Innovate</p>
          </div>

          <div className="hero-actions-row">
            <a href="#projects" className="btn-explore">
              <span>Explore My Work</span>
              <ArrowRight size={18} />
            </a>

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/moumi-dey-235004359/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon size={19} />
              </a>
              <a
                href="https://github.com/moumidey91-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <GithubIcon size={19} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
