import { FaBriefcase, FaEnvelope, FaGraduationCap, FaJava } from 'react-icons/fa6';
import { aboutProfile } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

function AboutSection() {
  const degreeDetail = aboutProfile.details.find((item) => item.key === 'degree');
  const roleDetail = aboutProfile.details.find((item) => item.key === 'role');
  const emailDetail = aboutProfile.details.find((item) => item.key === 'email');

  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" title="About">
          {aboutProfile.subtitle}
        </SectionHeading>
        <div className="about-bento">
          <article className="about-card-full about-bento-card about-bento-main">
            <div>
              <div className="card-header bento-card-header">
                <span className="bento-icon-badge" aria-hidden="true">
                  <FaJava />
                </span>
                <div>
                  <p className="bento-eyebrow">Profile</p>
                  <h3>{aboutProfile.heading}</h3>
                </div>
              </div>
              <p className="about-summary">{aboutProfile.summary}</p>
            </div>
            {degreeDetail && (
              <div className="bento-meta-pill">
                <FaGraduationCap aria-hidden="true" />
                <span>{degreeDetail.value}</span>
              </div>
            )}
          </article>

          <div className="about-bento-stack">
            {roleDetail && (
              <article className="about-bento-card about-bento-role">
                <div className="bento-status-row">
                  <span className="bento-status-dot" aria-hidden="true"></span>
                  <span className="bento-eyebrow">{roleDetail.label}</span>
                </div>
                <div className="bento-role-content">
                  <FaBriefcase className="bento-tile-icon" aria-hidden="true" />
                  <div>
                    <h3>{roleDetail.value}</h3>
                    <p>Promoted in December 2026 · Enterprise delivery &amp; Spring Boot</p>
                  </div>
                </div>
              </article>
            )}

            {emailDetail && (
              <article className="about-bento-card about-bento-email">
                <span className="bento-eyebrow">{emailDetail.label}</span>
                <a className="bento-email-link" href={emailDetail.href}>
                  <FaEnvelope aria-hidden="true" />
                  <span>{emailDetail.value}</span>
                </a>
                <p>Direct contact for Java backend engineering roles.</p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
