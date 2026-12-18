import React, { useState, useEffect, useRef } from 'react';
import {
  Mail, Phone, MapPin, Code, Briefcase, GraduationCap,
  ExternalLink, Menu, X, Sun, Moon, ArrowUpRight, Layers, Sparkles
} from 'lucide-react';
import './Portfolio.css';

/* Brand icons are inline SVGs: newer lucide-react versions no longer ship them */
const Github = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);
const Linkedin = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

/* "HH" monogram: two H's sharing the middle stem */
export const Logo = ({ size = 34 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    role="img"
    aria-label="Haroon Hammad logo"
    className="logo"
  >
    <defs>
      {/* Main gradient */}
      <linearGradient id="hh-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#7c8cff" />
        <stop offset="0.5" stopColor="#5b6cff" />
        <stop offset="1" stopColor="#2ee6c5" />
      </linearGradient>

      {/* Soft glow */}
      <filter id="hh-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Inner highlight gradient */}
      <linearGradient id="hh-shine" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.25" />
        <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Rounded square base */}
    <rect width="64" height="64" rx="16" fill="url(#hh-grad)" />

    {/* Top shine overlay */}
    <rect width="64" height="64" rx="16" fill="url(#hh-shine)" />

    {/* Geometric H monogram */}
    <g filter="url(#hh-glow)">
      {/* Left vertical bar */}
      <rect x="17" y="16" width="7" height="32" rx="3.5" fill="#07080d" />
      {/* Right vertical bar */}
      <rect x="40" y="16" width="7" height="32" rx="3.5" fill="#07080d" />
      {/* Crossbar */}
      <rect x="24" y="28.5" width="16" height="7" rx="3.5" fill="#07080d" />
    </g>

    {/* Accent dot */}
    <circle cx="48" cy="16" r="3.5" fill="#2ee6c5" />
    <circle cx="48" cy="16" r="3.5" fill="#ffffff" opacity="0.35" />
  </svg>
);

/* ---------- DATA ---------- */

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// `core: true` = strongest skills (highlighted)
const skillGroups = [
  {
    title: 'Front-End',
    items: [
      { name: 'HTML', core: true },
      { name: 'CSS', core: true },
      { name: 'JavaScript', core: true },
      { name: 'React', core: true },
      { name: 'Next.js' },
      { name: 'Tailwind' },
      { name: 'Three.js' },
    ],
  },
  {
    title: 'Back-End',
    items: [{ name: 'Node.js' }, { name: 'Crow (C++)' }],
  },
  {
    title: 'Languages',
    items: [{ name: 'C++' }, { name: 'Java' }, { name: 'C#' }, { name: 'Assembly' }],
  },
];

const projects = [
  {
    title: 'Everon',
    description: 'A design and IT studio website covering illustration, comic art, web design and development, 3D printing, and soft toys and fursuits.',
    tech: ['React', 'CSS'],
    live: 'https://everon-beta.vercel.app/',
  },
  {
    title: 'StudyTogether',
    description: 'A free, no-signup group-study app with temporary rooms: shared real-time whiteboard, live chat, research browser, file sharing, synced Pomodoro timer and exportable study notes.',
    tech: ['Real-time', 'Whiteboard', 'Chat'],
    live: 'https://study-together-lemon.vercel.app/',
  },
  {
    title: 'LexEye',
    description: 'A legal-help application. Users describe their problem and LexEye shows how the law can help them.',
    tech: ['Vite', 'Tailwind', 'Spline'],
    github: 'https://github.com/Haroon300/LexEye',
    live: 'https://lexeye.vercel.app/',
  },
  {
    title: 'NEXA',
    description: 'A gesture-controlled blog site. Readers navigate and interact using hand gestures tracked through the webcam.',
    tech: ['Three.js', 'CSS', 'MediaPipe'],
    github: 'https://github.com/Haroon300/GestureBlog',
    live: 'https://gesture-blog.vercel.app/',
  },
  {
    title: 'ANT',
    description: 'A social media website with user authentication. React front end talking to a Crow backend API written in C++.',
    tech: ['React', 'CSS', 'C++', 'Crow'],
    github: 'https://github.com/Haroon300/ANT.git',
    live: 'https://ant-7zrb.vercel.app/',
  },
  {
    title: 'F.R.I.D.A.Y',
    description: 'A home automation system built entirely in Assembly.',
    tech: ['Assembly'],
    github: 'https://github.com/Haroon300/F.R.I.D.A.Y.git',
  },
  {
    title: 'LexEye Survey Form',
    description: 'A survey form built to gather user feedback ahead of the LexEye launch.',
    tech: ['React'],
    github: 'https://github.com/Haroon300/LexEye_SurveyForm.git',
    live: 'https://lex-eye-survey-form.vercel.app/#survey',
  },
];

const education = [
  {
    degree: 'BS in Computer Science',
    institution: 'University of Karachi',
    period: '2024 – 2028',
    status: 'Current',
  },
  {
    degree: 'DAE in Software Technology',
    institution: 'Aligarh Institute of Technology',
    period: '2021 – 2023',
    status: 'Completed',
  },
  {
    degree: 'Intermediate in Pre-Engineering',
    institution: 'Govt. Degree College Gulzar-e-Hijri',
    period: '2019 – 2020',
    status: 'Completed',
  },
];

/* ---------- HELPERS ---------- */

// Fades + slides children in when they scroll into view
const Reveal = ({ children, delay = 0, className = '', as: Tag = 'div' }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

// Cursor-following spotlight glow on cards
const trackSpotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const SectionHeading = ({ index, title, subtitle }) => (
  <Reveal className="section-heading">
    <span className="section-index">{index}</span>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </Reveal>
);

const ProjectCard = ({ project, index, showRole }) => (
  <article className="project-card spotlight" onMouseMove={trackSpotlight}>
    <div className="project-top">
      <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="icon-link">
            <Github size={18} />
          </a>
        )}
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="icon-link">
            <ExternalLink size={18} />
          </a>
        )}
      </div>
    </div>
    <h3 className="project-title">{project.title}</h3>
    {showRole && <p className="project-role">{project.role}</p>}
    <p className="project-description">{project.description}</p>
    <ul className="project-tech">
      {project.tech.map((t) => (
        <li key={t} className="tech-tag">{t}</li>
      ))}
    </ul>
    {(project.live || project.github) && (
      <a
        className="project-cta"
        href={project.live || project.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        {project.live ? 'View live' : 'View code'} <ArrowUpRight size={16} />
      </a>
    )}
  </article>
);

/* ---------- COMPONENT ---------- */

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* storage unavailable – ignore */
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (y / max) * 100 : 0);
      setScrolled(y > 20);

      const pos = y + 200;
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="portfolio" data-theme={theme}>
      <div className="progress-bar" style={{ width: `${progress}%` }} />
      <div className="bg-glow" aria-hidden="true">
        <span /><span />
      </div>

      {/* Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <button className="brand" onClick={() => scrollToSection('home')} aria-label="Go to top">
            <Logo size={34} />
            <span className="brand-name">Haroon Hammad</span>
          </button>

          <nav className="desktop-menu" aria-label="Main">
            {NAV.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`nav-link ${activeSection === id ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle light/dark theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="mobile-menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="mobile-menu" aria-label="Mobile">
            {NAV.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className={`mobile-nav-link ${activeSection === id ? 'active' : ''}`}
              >
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero">
          <div className="container hero-inner">
            <p className="hero-status">
              <span className="pulse-dot" /> Open to opportunities worldwide
            </p>
            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">Haroon Hammad</span>.
              <br />
              I build fast, polished interfaces for the web.
            </h1>
            <p className="hero-description">
              Front-End Developer and BS Computer Science student in Karachi. Currently a Front-End Intern at
              Coderatory, shipping React projects, from gesture-controlled sites to law-tech apps.
            </p>
            <div className="hero-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn primary">
                <Code size={18} /> View my work
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn secondary">
                Get in touch
              </button>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/Haroon300?tab=repositories" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a>
              <a href="https://pk.linkedin.com/in/haroon-hammad-0b5605264" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="mailto:haroonhammad300@gmail.com" aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          <button className="scroll-hint" onClick={() => scrollToSection('about')} aria-label="Scroll to About">
            <span />
          </button>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container">
            <SectionHeading index="01" title="About me" />
            <div className="about-grid">
              <Reveal className="about-content">
                <p>
                  I&apos;m a front-end developer working as an intern at Coderatory in Karachi. I like turning ideas into
                  responsive, user-friendly applications, and I enjoy the experimental side of the web: WebGL, gesture
                  input and 3D.
                </p>
                <p>
                  I&apos;m pursuing a Bachelor&apos;s in Computer Science at the University of Karachi, and I&apos;m always
                  eager to learn new technologies and take on challenging projects.
                </p>
                <p className="about-location">
                  <MapPin size={18} /> Karachi, Pakistan · Willing to relocate
                </p>
              </Reveal>
              <Reveal delay={120} className="facts-card">
                <div onMouseMove={trackSpotlight} className="facts-inner spotlight">
                  <h3 className="facts-title">Quick facts</h3>
                  <ul className="facts-list">
                    <li><Briefcase size={18} /> Front-End Intern at Coderatory</li>
                    <li><GraduationCap size={18} /> BS Computer Science student</li>
                    <li><Layers size={18} /> React · Next.js · Node.js</li>
                    <li><Sparkles size={18} /> Gesture, 3D and real-time web projects</li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container">
            <SectionHeading index="02" title="Skills & technologies" subtitle="Highlighted chips are the tools I reach for first." />
            <div className="skills-grid">
              {skillGroups.map((group, i) => (
                <Reveal key={group.title} delay={i * 100} className="skill-group">
                  <div onMouseMove={trackSpotlight} className="skill-group-inner spotlight">
                    <h3 className="skill-group-title">{group.title}</h3>
                    <ul className="chip-list">
                      {group.items.map((s) => (
                        <li key={s.name} className={`chip ${s.core ? 'core' : ''}`}>{s.name}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">
            <SectionHeading index="03" title="Featured projects" subtitle="Things I've built, each with a live demo where available." />
            <div className="projects-grid">
              {projects.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 100}>
                  <ProjectCard project={p} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="container">
            <SectionHeading index="04" title="Education" />
            <ol className="timeline">
              {education.map((edu, i) => (
                <Reveal as="li" key={edu.degree} delay={i * 100} className={`timeline-item ${edu.status.toLowerCase()}`}>
                  <span className="timeline-dot" />
                  <div className="timeline-card">
                    <div className="timeline-head">
                      <h3 className="education-degree">{edu.degree}</h3>
                      <span className={`status-pill ${edu.status.toLowerCase()}`}>{edu.status}</span>
                    </div>
                    <p className="education-institution">{edu.institution}</p>
                    <p className="education-period">{edu.period}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <SectionHeading index="05" title="Get in touch" />
            <Reveal className="contact-card">
              <div onMouseMove={trackSpotlight} className="contact-inner spotlight">
                <div className="contact-copy">
                  <h3 className="contact-subtitle">
                    Let&apos;s build something <span className="gradient-text">together</span>.
                  </h3>
                  <p className="contact-description">
                    I&apos;m always interested in new opportunities and collaborations. Reach out for a project, an
                    internship, or just to talk tech.
                  </p>
                  <a className="btn primary" href="mailto:haroonhammad300@gmail.com">
                    <Mail size={18} /> Say hello
                  </a>
                </div>
                <ul className="contact-details">
                  <li>
                    <a href="mailto:haroonhammad300@gmail.com"><Mail size={18} /> haroonhammad300@gmail.com</a>
                  </li>
                  <li>
                    <a href="tel:+923192483747"><Phone size={18} /> +92 319 2483747</a>
                  </li>
                  <li>
                    <span><MapPin size={18} /> Karachi, Pakistan</span>
                  </li>
                  <li>
                    <a href="https://github.com/Haroon300?tab=repositories" target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>
                  </li>
                  <li>
                    <a href="https://pk.linkedin.com/in/haroon-hammad-0b5605264" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-brand"><Logo size={22} /> © {new Date().getFullYear()} Haroon Hammad. Built with React.</p>
          <button className="to-top" onClick={() => scrollToSection('home')}>
            Back to top <Sparkles size={14} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;