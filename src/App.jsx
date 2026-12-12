import { createElement, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  FaArrowRight,
  FaArrowUp,
  FaBriefcase,
  FaBuilding,
  FaCode,
  FaDatabase,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaGraduationCap,
  FaJava,
  FaLaptopCode,
  FaLinkedinIn,
  FaPhone,
  FaVial,
} from 'react-icons/fa6';
import {
  SiCodechef,
  SiGeeksforgeeks,
  SiHackerrank,
  SiLeetcode,
  SiSpring,
} from 'react-icons/si';
import Navbar from './components/Navbar.jsx';

const resumeUrl = '/files/SamarthDeelipKalegaonkarResume.pdf';
const portfolioUrl = 'https://samarth-deelip-kalegaonkar-portfolio.vercel.app/';
const profileLinks = [
  { name: 'HackerRank', href: 'https://www.hackerrank.com/SDKSamarth117', icon: SiHackerrank },
  { name: 'LeetCode', href: 'https://leetcode.com/u/SDKSamarth117/', icon: SiLeetcode },
  { name: 'CodeChef', href: 'https://www.codechef.com/users/code_sam1828', icon: SiCodechef },
  { name: 'GeeksforGeeks', href: 'https://auth.geeksforgeeks.org/user/kalegaonkacugn', icon: SiGeeksforgeeks },
];

const certifications = [
  {
    name: 'NPTEL - Programming in Java',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS102S5373027510018913',
  },
  {
    name: 'NPTEL - Database Management Systems',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs79/Course/NPTEL23CS79S3493044210062979.pdf',
  },
  {
    name: 'Java Foundation Certification',
    issuer: 'Infosys Springboard',
    href: 'https://drive.google.com/file/d/1mSc29dn2e-mOQtyJ4msHy8a7KYXycHYy/view?usp=drive_link',
  },
  {
    name: 'Problem Solving through Programming in C',
    issuer: 'NPTEL',
    href: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS45S2311156302102787',
  },
  {
    name: 'Java Data Structures',
    issuer: 'LinkedIn Learning',
    href: 'https://www.linkedin.com/learning/certificates/904553845d29d34e8cf174613f539f5c056364652df28ae35e223d7af64de8ee',
  },
  {
    name: 'Java Object-Oriented Programming',
    issuer: 'LinkedIn Learning',
    href: 'https://www.linkedin.com/learning/certificates/ddee3ac4e79ff842fa4f3a334d4aee4123f63ddb8f9a16f4a01538679bcf818a',
  },
  {
    name: 'Python Foundation Certification',
    issuer: 'Infosys Springboard',
    href: 'https://drive.google.com/file/d/1g0ixw_mjmIOLW0PeGiM3t9PBuI2liAwV/view?usp=sharing',
  },
];

function SectionHeading({ id, title, children }) {
  return (
    <header className="section-header">
      <h2 className="section-title" id={id}>{title}</h2>
      {children && <p className="section-subtitle">{children}</p>}
    </header>
  );
}

function TechnologyTags({ items }) {
  return (
    <ul className="technology-tags" aria-label="Technologies">
      {items.map((item) => <li className="tech-tag" key={item}>{item}</li>)}
    </ul>
  );
}

function SourceLink({ href, project }) {
  return (
    <a
      className="project-source-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View source for ${project}`}
    >
      View source <FaArrowRight aria-hidden="true" />
    </a>
  );
}

function CodingProfileLink({ name, href, icon }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile`}>
        {createElement(icon, { 'aria-hidden': true })} {name}
      </a>
    </li>
  );
}

function App() {
  const [theme, setTheme] = useState(
    () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
  );
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [tapEffect, setTapEffect] = useState(null);
  const scrollProgressRef = useRef(null);
  const themeTransitionTimeout = useRef(null);
  const tapEffectSequence = useRef(0);

  useEffect(() => () => window.clearTimeout(themeTransitionTimeout.current), []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let touchStart = null;
    const handlePointerDown = (event) => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      if (
        event.target instanceof Element
        && event.target.closest('a, button, input, textarea, select, [contenteditable="true"], [role="button"], [role="link"]')
      ) {
        touchStart = null;
        return;
      }

      touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    };
    const handlePointerUp = (event) => {
      if (
        !touchStart
        || event.pointerType !== 'touch'
        || event.pointerId !== touchStart.id
      ) return;

      const distance = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y);
      if (distance < 12) {
        setTapEffect({ id: ++tapEffectSequence.current, x: event.clientX, y: event.clientY });
      }
      touchStart = null;
    };
    const handlePointerCancel = () => {
      touchStart = null;
    };

    document.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    document.addEventListener('pointerup', handlePointerUp, { capture: true, passive: true });
    document.addEventListener('pointercancel', handlePointerCancel, { capture: true, passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('pointerup', handlePointerUp, true);
      document.removeEventListener('pointercancel', handlePointerCancel, true);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) favicon.href = `/images/logo-${theme}.webp`;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      console.error('Unable to save the portfolio theme preference.', error);
    }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const targets = document.querySelectorAll(
      '.section-header, .about-card-full, .resume-card, .portfolio-project-card, .contact-card',
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((target) => {
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove('reveal-on-scroll', 'is-visible'));
    };
  }, []);

  useEffect(() => {
    const updateVisibility = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
          ? Math.min(window.scrollY / scrollableHeight, 1)
          : 0;
        scrollProgressRef.current?.style.setProperty('--scroll-progress', progress);
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const updateTheme = () => {
      document.documentElement.dataset.theme = nextTheme;
      flushSync(() => setTheme(nextTheme));
    };

    window.clearTimeout(themeTransitionTimeout.current);
    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      && document.startViewTransition
    ) {
      document.startViewTransition(updateTheme);
      return;
    }

    updateTheme();
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="bg-animation" aria-hidden="true"></div>
      <div className="scroll-progress" aria-hidden="true" ref={scrollProgressRef}>
        <span></span>
      </div>
      {tapEffect && (
        <img
          key={tapEffect.id}
          className="tap-monogram"
          src={`/images/cursor-${theme}.png`}
          alt=""
          aria-hidden="true"
          style={{ left: tapEffect.x, top: tapEffect.y }}
          onAnimationEnd={() => setTapEffect(null)}
        />
      )}

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" tabIndex="-1">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-container">
            <div className="hero-content">
              <div className="hero-text">
                <h1 className="hero-title" id="hero-title">
                  <span className="text-gradient">Samarth Deelip Kalegaonkar</span>
                </h1>
                <p className="hero-subtitle">Java Backend Developer</p>
                <p className="hero-description">
                  I build Spring Boot applications and REST APIs, with experience in
                  application security, testing, and CI/CD.
                </p>
                <div className="hero-buttons">
                  <a className="btn btn-primary" href="#projects">
                    View Projects <FaArrowRight aria-hidden="true" />
                  </a>
                  <a className="btn btn-secondary" href={resumeUrl} download>
                    <FaDownload aria-hidden="true" /> Download Résumé
                  </a>
                </div>
                <div className="social-links" role="group" aria-label="Primary social profiles">
                  <a
                    className="social-link"
                    href="https://github.com/SamK1828"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                  >
                    <FaGithub aria-hidden="true" />
                  </a>
                  <a
                    className="social-link"
                    href="https://www.linkedin.com/in/samarth-deelip-kalegaonkar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-image">
              <div className="image-container">
                <div className="rotating-border" aria-hidden="true"></div>
                <div className="profile-wrapper">
                  <img
                    src="/images/Profile.webp"
                    alt="Portrait of Samarth Deelip Kalegaonkar"
                    className="profile-image"
                    width="768"
                    height="768"
                    fetchPriority="high"
                  />
                </div>
                <span className="floating-element java-icon" aria-hidden="true"><FaJava /></span>
                <span className="floating-element spring-icon" aria-hidden="true"><SiSpring /></span>
                <span className="floating-element database-icon" aria-hidden="true"><FaDatabase /></span>
                <span className="floating-element python-icon" aria-hidden="true"><FaCode /></span>
              </div>
            </div>
          </div>
          <a className="scroll-indicator" href="#about" aria-label="Scroll to About">
            <span className="scroll-arrow" aria-hidden="true"></span>
            <span>Scroll Down</span>
          </a>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="container">
            <SectionHeading id="about-title" title="About">
              Java backend developer focused on secure, maintainable Spring applications.
            </SectionHeading>
            <article className="about-card-full">
              <div className="card-header">
                <FaJava aria-hidden="true" />
                <h3>Professional Profile</h3>
              </div>
              <p>
                I build applications and REST APIs with Java, Spring Boot, Spring Data JPA,
                Spring Security, and AOP. My experience includes enterprise delivery,
                application security remediation, testing, and CI/CD workflows.
              </p>
              <dl className="info-grid">
                <div className="info-item">
                  <dt>
                    <span className="info-item-icon"><FaGraduationCap aria-hidden="true" /></span>
                    <span className="info-item-label">Degree</span>
                  </dt>
                  <dd>B.Tech in Computer Science &amp; Engineering</dd>
                </div>
                <div className="info-item">
                  <dt>
                    <span className="info-item-icon"><FaBriefcase aria-hidden="true" /></span>
                    <span className="info-item-label">Current role</span>
                  </dt>
                  <dd>Programmer Analyst Trainee at Cognizant</dd>
                </div>
                <div className="info-item">
                  <dt>
                    <span className="info-item-icon"><FaEnvelope aria-hidden="true" /></span>
                    <span className="info-item-label">Email</span>
                  </dt>
                  <dd><a href="mailto:kalegaonkarsamarth@gmail.com">kalegaonkarsamarth@gmail.com</a></dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="container">
            <SectionHeading id="experience-title" title="Experience" />
            <div className="resume-card-grid experience-timeline">
              <article className="resume-card">
                <div className="resume-card-header">
                  <div>
                    <h3>Programmer Analyst Trainee</h3>
                    <p className="resume-card-organization">Cognizant</p>
                  </div>
                  <FaBriefcase className="resume-card-icon" aria-hidden="true" />
                </div>
                <p className="resume-card-meta">December 2025 – Present</p>
                <ul>
                  <li>Contribute to application development and delivery for an enterprise client engagement.</li>
                  <li>Support Spring Boot vulnerability remediation activities.</li>
                  <li>Use Jira for issue tracking and work with CI/CD workflows involving Jenkins, Spinnaker, and Bitbucket.</li>
                  <li>Collaborate across teams and participate in enterprise release processes.</li>
                </ul>
              </article>
              <article className="resume-card">
                <div className="resume-card-header">
                  <div>
                    <h3>Java Development Intern</h3>
                    <p className="resume-card-organization">Infosys Springboard</p>
                  </div>
                  <FaLaptopCode className="resume-card-icon" aria-hidden="true" />
                </div>
                <p className="resume-card-meta">Internship</p>
                <ul>
                  <li>Built a hospital management system using Java, Spring Boot, Thymeleaf, and MySQL.</li>
                  <li>Implemented appointment scheduling and doctor management modules.</li>
                  <li>Completed the project review.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="container">
            <SectionHeading id="projects-title" title="Selected Projects" />
            <div className="projects-grid selected-projects">
              <article className="project-card portfolio-project-card primary-project-card">
                <div className="project-card-heading">
                  <div>
                    <p className="project-eyebrow">Infosys Springboard Internship</p>
                    <h3 id="care-project-title">Care and Cure Hospital Management System</h3>
                  </div>
                  <FaBuilding className="project-heading-icon" aria-hidden="true" />
                </div>
                <p className="project-summary">
                  A hospital-management application built during my Infosys Springboard
                  internship with a Spring MVC web interface and MySQL persistence.
                </p>
                <p className="project-contribution">
                  <strong>What I built</strong>
                  I implemented the appointment scheduling and doctor management modules.
                </p>
                <SourceLink
                  href="https://github.com/springboardmentor414/CareAndCureHospitalManagementApp"
                  project="Care and Cure Hospital Management System"
                />
                <dl className="project-detail-grid">
                  <div>
                    <dt>Problem</dt>
                    <dd>Support core hospital workflows, including appointment scheduling and doctor management.</dd>
                  </div>
                  <div>
                    <dt>Technical decision</dt>
                    <dd>
                      The repository documents a three-layer MVC structure with Spring MVC,
                      a service layer, and Spring Data JPA repositories.
                    </dd>
                  </div>
                  <div>
                    <dt>Verification</dt>
                    <dd>Completed the project review during the internship, as listed in my résumé.</dd>
                  </div>
                </dl>
                <div className="project-walkthrough">
                  <h4>Run locally</h4>
                  <ol>
                    <li>Set up MySQL and configure the database connection in <code>application.properties</code>.</li>
                    <li>Build and start the project with <code>mvn clean install</code> and <code>mvn spring-boot:run</code>.</li>
                    <li>Open the documented local app at <code>localhost:9093</code>.</li>
                  </ol>
                  <p>
                    The repository README documents the local workflow and patient, doctor,
                    and admin routes. A configured database is required.
                  </p>
                </div>
                <TechnologyTags items={['Java 17', 'Spring Boot 3', 'Spring Data JPA', 'Thymeleaf', 'MySQL 8', 'Maven']} />
              </article>

              <article className="project-card portfolio-project-card">
                <div className="project-card-heading">
                  <div>
                    <p className="project-eyebrow">In progress · Spring Boot + React</p>
                    <h3>Smart Contact Manager</h3>
                  </div>
                  <FaDatabase className="project-heading-icon" aria-hidden="true" />
                </div>
                <p className="project-summary">
                  A contact manager with a React frontend and Spring Boot JSON API.
                  Its README documents account registration and sign-in, contact CRUD,
                  search, favorites, tags, and per-account ownership checks.
                </p>
                <SourceLink
                  href="https://github.com/SamK1828/Smart-Contact-Manager"
                  project="Smart Contact Manager"
                />
                <div className="project-walkthrough">
                  <h4>Documented local workflow</h4>
                  <p>
                    Run MySQL, start the backend on port 8282, then run the Vite frontend
                    on port 5173. The repository README contains environment setup and
                    commands for both applications.
                  </p>
                </div>
                <TechnologyTags items={['Java', 'Spring Boot', 'React', 'MySQL', 'Session Authentication', 'CSRF']} />
              </article>

              <article className="project-card portfolio-project-card">
                <div className="project-card-heading">
                  <div>
                    <p className="project-eyebrow">Team project · four contributors</p>
                    <h3>React + Spring Boot Student Manager</h3>
                  </div>
                  <FaLaptopCode className="project-heading-icon" aria-hidden="true" />
                </div>
                <p className="project-summary">
                  A team-built student management system. The README credits me as
                  frontend developer and tester; my commit history documents login and
                  registration pages, protected routes, an auth service, and a frontend
                  service refactor.
                </p>
                <SourceLink
                  href="https://github.com/SamK1828/React-SpringBoot-Student-Manager"
                  project="React and Spring Boot Student Manager"
                />
                <div className="project-walkthrough">
                  <h4>Verification and scope</h4>
                  <p>
                    The repository includes a Spring Boot context-load test. The README
                    describes team-level CRUD, search, and marks filtering; it does not
                    attribute each feature to one contributor.
                  </p>
                </div>
                <TechnologyTags items={['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'MySQL', 'JUnit']} />
              </article>
            </div>

            <section className="other-projects" aria-labelledby="other-projects-title">
              <div className="other-projects-heading">
                <div>
                  <p className="project-eyebrow">Additional work</p>
                  <h3 id="other-projects-title">Other Projects</h3>
                </div>
              </div>
              <div className="other-projects-grid">
                <article className="other-project-card">
                  <h4>Modern Portfolio Website</h4>
                  <p>Responsive React and Vite portfolio, with theme support and motion effects.</p>
                  <a
                    className="project-source-link"
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View demo of the Modern Portfolio Website"
                  >
                    View demo <FaArrowRight aria-hidden="true" />
                  </a>
                  <TechnologyTags items={['React', 'Vite', 'CSS']} />
                </article>
                <article className="other-project-card">
                  <h4>Potato Leaf Disease Detection</h4>
                  <p>
                    Team mini-project: a CNN-based potato-leaf classifier with a Flask web app
                    and REST API checks, as described in the résumé and project README.
                  </p>
                  <SourceLink
                    href="https://github.com/SamK1828/Potato-Leaf-Disease-Detection"
                    project="Potato Leaf Disease Detection"
                  />
                  <TechnologyTags items={['Python', 'CNN', 'Flask', 'OpenCV']} />
                </article>
                <article className="other-project-card">
                  <h4>Facial Recognition Attendance System</h4>
                  <p>
                    Team mini-project using LBPH, a Python interface, and MySQL for
                    attendance and user data, as documented in the résumé.
                  </p>
                  <SourceLink
                    href="https://github.com/SamK1828/Facial-Recognition-Attendance-System"
                    project="Facial Recognition Attendance System"
                  />
                  <TechnologyTags items={['Python', 'OpenCV', 'LBPH', 'MySQL']} />
                </article>
              </div>
            </section>
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <SectionHeading id="skills-title" title="Skills">
              A compact overview of the tools and concepts reflected in my projects and experience.
            </SectionHeading>
            <div className="skill-groups">
              <article className="skill-group">
                <h3><FaJava aria-hidden="true" /> Java &amp; Spring</h3>
                <p>Java, Spring Boot, Spring MVC, Spring Data JPA, Spring Security, Hibernate, AOP</p>
              </article>
              <article className="skill-group">
                <h3><FaDatabase aria-hidden="true" /> APIs &amp; Persistence</h3>
                <p>REST API design, MySQL, H2, relational data, microservices</p>
              </article>
              <article className="skill-group">
                <h3><FaVial aria-hidden="true" /> Testing</h3>
                <p>JUnit 5, Mockito, Postman</p>
              </article>
              <article className="skill-group">
                <h3><FaCode aria-hidden="true" /> Build &amp; Delivery</h3>
                <p>Maven, Git, GitHub, Bitbucket, Jira, Jenkins, Spinnaker, CI/CD</p>
              </article>
            </div>
            <div className="coding-profiles">
              <h3>Coding profiles</h3>
              <ul>
                {profileLinks.map((profile) => (
                  <CodingProfileLink key={profile.name} {...profile} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section education-section" id="education" aria-labelledby="education-title">
          <div className="container">
            <SectionHeading id="education-title" title="Education" />
            <article className="resume-card education-card">
              <div className="resume-card-header">
                <div>
                  <h3>B.Tech, Computer Science &amp; Engineering</h3>
                  <p className="resume-card-organization">CSMSS Chh. Shahu College of Engineering</p>
                </div>
                <FaGraduationCap className="resume-card-icon" aria-hidden="true" />
              </div>
              <p className="resume-card-meta">DBATU, Lonere, Maharashtra · 2021–2025</p>
              <p>CGPA: 7.59</p>
            </article>
            <p className="education-secondary">
              Earlier education: Higher Secondary, Maharashtra State Board (2019–2021);
              Secondary, CBSE (2018–2019).
            </p>
          </div>
        </section>

        <section className="section certifications-section" id="certifications" aria-labelledby="certifications-title">
          <div className="container">
            <SectionHeading id="certifications-title" title="Certifications" />
            <div className="certification-list">
              {certifications.map(({ name, issuer, href }) => (
                <article className="certification-card" key={name}>
                  <div>
                    <h3>{name}</h3>
                    <p>{issuer}</p>
                  </div>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`View ${name} certificate`}>
                    Verify <FaArrowRight aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <SectionHeading id="contact-title" title="Get in touch">
              I’m interested in Java backend opportunities and conversations about building reliable applications.
            </SectionHeading>
            <div className="contact-actions">
              <a className="contact-action" href="mailto:kalegaonkarsamarth@gmail.com">
                <FaEnvelope aria-hidden="true" />
                <span>Email</span>
                <strong>kalegaonkarsamarth@gmail.com</strong>
              </a>
              <a
                className="contact-action"
                href="https://www.linkedin.com/in/samarth-deelip-kalegaonkar/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn aria-hidden="true" />
                <span>LinkedIn</span>
                <strong>Connect with me</strong>
              </a>
              <a className="contact-action" href={resumeUrl} download>
                <FaDownload aria-hidden="true" />
                <span>Download Résumé</span>
                <strong>PDF · 1 page</strong>
              </a>
            </div>
            <a className="contact-phone" href="tel:+918766431527">
              <FaPhone aria-hidden="true" /> +91 8766431527
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="footer-logo" href="#home">
                <img src={`/images/logo-${theme}.webp`} alt="" className="footer-logo-icon" width="36" height="36" />
                <span>Samarth Deelip Kalegaonkar</span>
              </a>
              <p>Java Backend Developer · Spring Boot · REST APIs</p>
              <div className="footer-social">
                <a href="https://github.com/SamK1828" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                  <FaGithub aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/in/samarth-deelip-kalegaonkar/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <FaLinkedinIn aria-hidden="true" />
                </a>
                <a href="mailto:kalegaonkarsamarth@gmail.com" aria-label="Email Samarth">
                  <FaEnvelope aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h2>Explore</h2>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#experience">Experience</a></li>
                  <li><a href="#projects">Selected Projects</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#education">Education</a></li>
                  <li><a href="#certifications">Certifications</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h2>Contact</h2>
                <ul>
                  <li><a href="mailto:kalegaonkarsamarth@gmail.com">Email</a></li>
                  <li><a href="https://www.linkedin.com/in/samarth-deelip-kalegaonkar/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                  <li><a href={resumeUrl} download>Download Résumé</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Samarth Deelip Kalegaonkar.</p>
            <p>Built with React and Vite.</p>
          </div>
        </div>
      </footer>

      <button
        className={`scroll-to-top${showScrollTop ? ' visible' : ''}`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        onClick={() => {
          const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
    </>
  );
}

export default App;
