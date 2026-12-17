import { FaGraduationCap } from 'react-icons/fa6';
import { education } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

function EducationSection() {
  return (
    <section className="section education-section" id="education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education-title" title="Education" />
        <article className="resume-card education-card">
          <div className="resume-card-header">
            <div>
              <h3>{education.degree}</h3>
              <p className="resume-card-organization">{education.institution}</p>
            </div>
            <FaGraduationCap className="resume-card-icon" aria-hidden="true" />
          </div>
          <p className="resume-card-meta">{education.meta}</p>
          <p>{education.cgpa}</p>
        </article>
        <p className="education-secondary">{education.secondary}</p>
      </div>
    </section>
  );
}

export default EducationSection;
