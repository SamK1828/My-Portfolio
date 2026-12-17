import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { navLinks, siteInfo } from '../data/portfolio.js';

function Footer({ theme }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">
              <img
                src={`/images/logo-${theme}.webp`}
                alt=""
                className="footer-logo-icon"
                width="36"
                height="36"
              />
              <span>{siteInfo.name}</span>
            </a>
            <p>{siteInfo.footerTagline}</p>
            <div className="footer-social">
              <a
                href={siteInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a
                href={siteInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <FaLinkedinIn aria-hidden="true" />
              </a>
              <a href={`mailto:${siteInfo.email}`} aria-label="Email Samarth">
                <FaEnvelope aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h2>Explore</h2>
              <ul>
                <li><a href="#home">Home</a></li>
                {navLinks.map(({ label, id }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label === 'Projects' ? 'Selected Projects' : label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-column">
              <h2>Contact</h2>
              <ul>
                <li><a href={`mailto:${siteInfo.email}`}>Email</a></li>
                <li>
                  <a href={siteInfo.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li><a href={siteInfo.resumeUrl} download>Download Résumé</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {siteInfo.name}.</p>
          <p>Built with React and Vite.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
