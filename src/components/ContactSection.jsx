import { FaDownload, FaEnvelope, FaLinkedinIn, FaPhone } from 'react-icons/fa6';
import { siteInfo } from '../data/portfolio.js';
import CopyButton from './CopyButton.jsx';
import SectionHeading from './SectionHeading.jsx';

function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" title="Get in touch">
          I’m interested in Java backend opportunities and conversations about building reliable applications.
        </SectionHeading>
        <div className="contact-actions">
          <a className="contact-action" href={`mailto:${siteInfo.email}`}>
            <FaEnvelope aria-hidden="true" />
            <span>Email</span>
            <strong>{siteInfo.email}</strong>
          </a>
          <a
            className="contact-action"
            href={siteInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn aria-hidden="true" />
            <span>LinkedIn</span>
            <strong>Connect with me</strong>
          </a>
          <a className="contact-action" href={siteInfo.resumeUrl} download>
            <FaDownload aria-hidden="true" />
            <span>Download Résumé</span>
            <strong>PDF · 1 page</strong>
          </a>
        </div>
        <div className="contact-utilities">
          <a className="contact-phone" href={siteInfo.phoneHref}>
            <FaPhone aria-hidden="true" /> {siteInfo.phone}
          </a>
          <div className="contact-copy-actions">
            <CopyButton
              value={siteInfo.email}
              label="email address"
              idleText="Copy email"
            />
            <CopyButton
              value={siteInfo.phone}
              label="phone number"
              idleText="Copy phone"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
