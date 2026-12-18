import { FaArrowRight, FaBuilding, FaDatabase, FaLaptopCode } from 'react-icons/fa6';
import { otherProjects, selectedProjects } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';
import TechnologyTags from './TechnologyTags.jsx';

const projectIcons = {
  building: FaBuilding,
  database: FaDatabase,
  laptop: FaLaptopCode,
};

function ProjectLink({ href, label, text = 'View source' }) {
  return (
    <a
      className="project-source-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {text} <FaArrowRight aria-hidden="true" />
    </a>
  );
}

function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" title="Selected Projects" />
        <div className="projects-grid selected-projects">
          {selectedProjects.map((project) => {
            const Icon = projectIcons[project.iconKey] ?? FaLaptopCode;
            return (
              <article
                className={`project-card portfolio-project-card${project.primary ? ' primary-project-card' : ''}`}
                key={project.id}
              >
                <div className="project-card-heading">
                  <div>
                    <p className="project-eyebrow">{project.eyebrow}</p>
                    <h3 id={project.titleId}>{project.title}</h3>
                  </div>
                  <Icon className="project-heading-icon" aria-hidden="true" />
                </div>
                <p className="project-summary">{project.summary}</p>
                {project.contribution && (
                  <p className="project-contribution">
                    <strong>What I built</strong>
                    {project.contribution}
                  </p>
                )}
                <ProjectLink
                  href={project.sourceUrl}
                  label={`View source for ${project.sourceLabel}`}
                />
                {project.details && (
                  <dl className="project-detail-grid">
                    {project.details.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <TechnologyTags items={project.technologies} />
              </article>
            );
          })}
        </div>

        <section className="other-projects" aria-labelledby="other-projects-title">
          <div className="other-projects-heading">
            <div>
              <p className="project-eyebrow">Additional work</p>
              <h3 id="other-projects-title">Other Projects</h3>
            </div>
          </div>
          <div className="other-projects-grid">
            {otherProjects.map((project) => (
              <article className="other-project-card" key={project.id}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <ProjectLink
                  href={project.href}
                  label={project.ariaLabel}
                  text={project.linkText}
                />
                <TechnologyTags items={project.technologies} />
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default ProjectsSection;
