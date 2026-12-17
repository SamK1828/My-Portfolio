import {
  FaArrowRight,
  FaCode,
  FaDatabase,
  FaDownload,
  FaGithub,
  FaJava,
  FaLinkedinIn,
} from 'react-icons/fa6';
import { SiSpring } from 'react-icons/si';
import { siteInfo } from '../data/portfolio.js';

function HeroSection() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title" id="hero-title">
              <span className="text-gradient">{siteInfo.name}</span>
            </h1>
            <p className="hero-subtitle">{siteInfo.role}</p>
            <p className="hero-description">{siteInfo.heroDescription}</p>
            <div className="hero-buttons">
              <a className="btn btn-primary" href="#projects">
                View Projects <FaArrowRight aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href={siteInfo.resumeUrl} download>
                <FaDownload aria-hidden="true" /> Download Résumé
              </a>
            </div>
            <div className="social-links" role="group" aria-label="Primary social profiles">
              <a
                className="social-link"
                href={siteInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a
                className="social-link"
                href={siteInfo.linkedinUrl}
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
                alt={`Portrait of ${siteInfo.name}`}
                className="profile-image"
                width="768"
                height="768"
                fetchPriority="high"
              />
            </div>
            <span className="floating-element java-icon" aria-hidden="true"><FaJava /></span>
            <span className="floating-element spring-icon" aria-hidden="true"><SiSpring /></span>
            <span className="floating-element database-icon" aria-hidden="true"><FaDatabase /></span>
            <span className="floating-element code-icon" aria-hidden="true"><FaCode /></span>
          </div>
        </div>
      </div>
      <a className="scroll-indicator" href="#about" aria-label="Scroll to About">
        <span className="scroll-arrow" aria-hidden="true"></span>
        <span>Scroll Down</span>
      </a>
    </section>
  );
}

export default HeroSection;
