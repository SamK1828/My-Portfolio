import { useMemo, useState } from 'react';
import { FaArrowRight, FaChevronDown, FaChevronUp } from 'react-icons/fa6';
import { certifications } from '../data/portfolio.js';
import SectionHeading from './SectionHeading.jsx';

const INITIAL_VISIBLE_COUNT = 4;

function CertificationsSection() {
  const [selectedIssuer, setSelectedIssuer] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const issuers = useMemo(() => {
    const counts = certifications.reduce((acc, cert) => {
      acc[cert.issuer] = (acc[cert.issuer] || 0) + 1;
      return acc;
    }, {});

    return [
      { name: 'All', count: certifications.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filtered = useMemo(() => {
    if (selectedIssuer === 'All') return certifications;
    return certifications.filter((cert) => cert.issuer === selectedIssuer);
  }, [selectedIssuer]);

  const canCollapse = selectedIssuer === 'All' && filtered.length > INITIAL_VISIBLE_COUNT;
  const visibleCertifications = canCollapse && !showAll
    ? filtered.slice(0, INITIAL_VISIBLE_COUNT)
    : filtered;

  return (
    <section className="section certifications-section" id="certifications" aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeading id="certifications-title" title="Certifications" />

        <div className="certification-filters" role="group" aria-label="Filter certifications by issuer">
          {issuers.map(({ name, count }) => {
            const active = selectedIssuer === name;
            return (
              <button
                key={name}
                type="button"
                className={`certification-filter-btn${active ? ' active' : ''}`}
                aria-pressed={active}
                onClick={() => {
                  setSelectedIssuer(name);
                  setShowAll(false);
                }}
              >
                <span>{name}</span>
                <span className="certification-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="certification-list">
          {visibleCertifications.map(({ name, issuer, href }) => (
            <article className="certification-card certification-card-animated" key={name}>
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

        {canCollapse && (
          <div className="certification-toggle-wrap">
            <button
              type="button"
              className="certification-toggle-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((expanded) => !expanded)}
            >
              {showAll ? (
                <>
                  Show fewer <FaChevronUp aria-hidden="true" />
                </>
              ) : (
                <>
                  Show all {filtered.length} certifications <FaChevronDown aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default CertificationsSection;
