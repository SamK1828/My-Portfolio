import { FaArrowUpRightFromSquare, FaCode, FaDatabase, FaJava, FaTerminal, FaVial } from 'react-icons/fa6';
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
        <div className="skills-bento">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.iconKey] ?? FaCode;
            return (
              <article className={`skill-group ${group.spanClass}`} key={group.id}>
                <h3>
                  <Icon aria-hidden="true" /> {group.title}
                </h3>
                <ul className="skill-pill-list" aria-label={`${group.title} technologies`}>
                  {group.tags.map((tag) => (
                    <li className="skill-pill" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
          <article className="skill-group coding-profiles-tile bento-span-4">
            <h3>
              <FaTerminal aria-hidden="true" /> Coding profiles
            </h3>
            <ul className="coding-profile-grid">
              {profileLinks.map(({ name, href, iconKey }) => {
                const Icon = profileIcons[iconKey];
                return (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile`}>
                      <span className="coding-profile-name">
                        {Icon && <Icon aria-hidden="true" />} {name}
                      </span>
                      <FaArrowUpRightFromSquare className="coding-profile-ext" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
