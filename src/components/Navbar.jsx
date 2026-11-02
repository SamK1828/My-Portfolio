import { useEffect, useRef, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
];

function Navbar({ theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const updateNavigation = () => {
      setScrolled(window.scrollY > 50);

      let current = 'home';
      document.querySelectorAll('section[id]').forEach((section) => {
        if (window.scrollY >= section.offsetTop - 200) current = section.id;
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateNavigation, { passive: true });
    updateNavigation();
    return () => window.removeEventListener('scroll', updateNavigation);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : undefined} aria-label="Primary navigation">
      <div className="nav-container">
        <a className="logo" href="#home" onClick={closeMenu}>
          <img src={`/images/logo-${theme}.png`} alt="" className="logo-icon" />
          Portfolio.
        </a>
        <ul className={`nav-links${menuOpen ? ' active' : ''}`} id="navLinks">
          {links.map(([label, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`nav-link${activeSection === id ? ' active' : ''}`}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
        </button>
        <button
          ref={toggleRef}
          className={`mobile-menu-toggle${menuOpen ? ' active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-controls="navLinks"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
