function TechnologyTags({ items }) {
  return (
    <ul className="technology-tags" aria-label="Technologies">
      {items.map((item) => (
        <li className="tech-tag" key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default TechnologyTags;
