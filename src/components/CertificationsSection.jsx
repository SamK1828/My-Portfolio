import { FaArrowRight } from 'react-icons/fa6';
import { certifications } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

function CertificationsSection() {
  return (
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
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${name} certificate`}
              >
                Verify <FaArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CertificationsSection;
