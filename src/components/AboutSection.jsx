import { FaBriefcase, FaEnvelope, FaGraduationCap, FaJava } from 'react-icons/fa6';
import { aboutProfile } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

const detailIcons = {
  degree: FaGraduationCap,
  role: FaBriefcase,
  email: FaEnvelope,
};

function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" title="About">
          {aboutProfile.subtitle}
        </SectionHeading>
        <article className="about-card-full">
          <div className="card-header">
            <FaJava aria-hidden="true" />
            <h3>{aboutProfile.heading}</h3>
          </div>
          <p className="about-summary">{aboutProfile.summary}</p>
          <dl className="info-grid">
            {aboutProfile.details.map(({ key, label, value, href }) => {
              const Icon = detailIcons[key];
              return (
                <div className="info-item" key={key}>
                  <dt>
                    <span className="info-item-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="info-item-label">{label}</span>
                  </dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </div>
              );
            })}
          </dl>
        </article>
      </div>
    </section>
  );
}

export default AboutSection;
