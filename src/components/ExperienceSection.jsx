import { FaBriefcase, FaLaptopCode } from 'react-icons/fa6';
import { experiences } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

const experienceIcons = {
  briefcase: FaBriefcase,
  laptop: FaLaptopCode,
};

function ExperienceSection() {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading id="experience-title" title="Experience" />
        <div className="resume-card-grid experience-timeline">
          {experiences.map((item) => {
            const Icon = experienceIcons[item.iconKey] ?? FaBriefcase;
            return (
              <article className="resume-card" key={item.id}>
                <div className="resume-card-header">
                  <div>
                    <h3>{item.title}</h3>
                    <p className="resume-card-organization">{item.organization}</p>
                  </div>
                  <Icon className="resume-card-icon" aria-hidden="true" />
                </div>
                <p className="resume-card-meta">{item.meta}</p>
                {item.roles && (
                  <ul className="experience-roles" aria-label={`Role progression at ${item.organization}`}>
                    {item.roles.map((role) => (
                      <li className="experience-role-item" key={`${role.title}-${role.period}`}>
                        <span className="experience-role-title">
                          <strong>{role.title}</strong>
                          {role.badge && <span className="experience-role-badge">{role.badge}</span>}
                        </span>
                        <span className="experience-role-period">{role.period}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <ul className="experience-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
