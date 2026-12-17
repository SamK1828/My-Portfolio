function SectionHeading({ id, title, children }) {
  return (
    <header className="section-header">
      <h2 className="section-title" id={id}>{title}</h2>
      {children && <p className="section-subtitle">{children}</p>}
    </header>
  );
}

export default SectionHeading;
