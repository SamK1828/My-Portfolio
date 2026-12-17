import { FaCode, FaDatabase, FaJava, FaVial } from 'react-icons/fa6';
import { SiCodechef, SiGeeksforgeeks, SiHackerrank, SiLeetcode } from 'react-icons/si';
import { profileLinks, skillGroups } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

const skillIcons = {
  java: FaJava,
  database: FaDatabase,
  vial: FaVial,
  code: FaCode,
};

const profileIcons = {
  hackerrank: SiHackerrank,
  leetcode: SiLeetcode,
  codechef: SiCodechef,
  geeksforgeeks: SiGeeksforgeeks,
};

function SkillsSection() {
  return (
    <section className="section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills">
          A compact overview of the tools and concepts reflected in my projects and experience.
        </SectionHeading>
        <div className="skill-groups">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.iconKey] ?? FaCode;
            return (
              <article className="skill-group" key={group.id}>
                <h3>
                  <Icon aria-hidden="true" /> {group.title}
                </h3>
                <p>{group.items}</p>
              </article>
            );
          })}
        </div>
        <div className="coding-profiles">
          <h3>Coding profiles</h3>
          <ul>
            {profileLinks.map(({ name, href, iconKey }) => {
              const Icon = profileIcons[iconKey];
              return (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile`}>
                    {Icon && <Icon aria-hidden="true" />} {name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
