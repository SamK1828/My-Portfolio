import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { FaArrowUp } from 'react-icons/fa6';
import AboutSection from './components/AboutSection.jsx';
import CertificationsSection from './components/CertificationsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import EducationSection from './components/EducationSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import Navbar from './components/Navbar.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';

const REVEAL_SELECTOR = [
  '.section-header',
  '.about-bento-card',
  '.resume-card',
  '.portfolio-project-card',
  '.other-project-card',
  '.skill-group',
  '.certification-card',
  '.contact-action',
].join(', ');

function App() {
  const [theme, setTheme] = useState(
    () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
  );
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [tapEffect, setTapEffect] = useState(null);
  const scrollProgressRef = useRef(null);
  const blueprintRef = useRef(null);
  const spotlightRef = useRef(null);
  const tapEffectSequence = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let touchStart = null;
    const handlePointerDown = (event) => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      if (
        event.target instanceof Element
        && event.target.closest('a, button, input, textarea, select, [contenteditable="true"], [role="button"], [role="link"]')
      ) {
        touchStart = null;
        return;
      }

      touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    };
    const handlePointerUp = (event) => {
      if (
        !touchStart
        || event.pointerType !== 'touch'
        || event.pointerId !== touchStart.id
      ) return;

      const distance = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y);
      if (distance < 12) {
        setTapEffect({ id: ++tapEffectSequence.current, x: event.clientX, y: event.clientY });
      }
      touchStart = null;
    };
    const handlePointerCancel = () => {
      touchStart = null;
    };

    document.addEventListener('pointerdown', handlePointerDown, { capture: true, passive: true });
    document.addEventListener('pointerup', handlePointerUp, { capture: true, passive: true });
    document.addEventListener('pointercancel', handlePointerCancel, { capture: true, passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('pointerup', handlePointerUp, true);
      document.removeEventListener('pointercancel', handlePointerCancel, true);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) favicon.href = `/images/logo-${theme}.webp`;

    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      console.error('Unable to save the portfolio theme preference.', error);
    }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const targets = document.querySelectorAll(REVEAL_SELECTOR);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    targets.forEach((target) => {
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove('reveal-on-scroll', 'is-visible'));
    };
  }, []);

  useEffect(() => {
    const updateVisibility = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
          ? Math.min(window.scrollY / scrollableHeight, 1)
          : 0;
        scrollProgressRef.current?.style.setProperty('--scroll-progress', progress);
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frameId = 0;
    const updateSpotlight = (clientX, clientY) => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        [spotlightRef.current, blueprintRef.current].forEach((element) => {
          if (!element) return;
          element.style.setProperty('--spotlight-x', `${clientX}px`);
          element.style.setProperty('--spotlight-y', `${clientY}px`);
          element.classList.add('is-active');
        });
      });
    };

    const handlePointerMove = (event) => {
      if (typeof event.clientX !== 'number' || typeof event.clientY !== 'number') return;
      updateSpotlight(event.clientX, event.clientY);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch' && typeof event.clientX === 'number' && typeof event.clientY === 'number') {
        updateSpotlight(event.clientX, event.clientY);
      }
    };

    const handlePointerLeave = (event) => {
      if (event.pointerType === 'touch') return;
      cancelAnimationFrame(frameId);
      spotlightRef.current?.classList.remove('is-active');
      blueprintRef.current?.classList.remove('is-active');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const updateTheme = () => {
      document.documentElement.dataset.theme = nextTheme;
      flushSync(() => setTheme(nextTheme));
    };

    if (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      && document.startViewTransition
    ) {
      document.startViewTransition(updateTheme);
      return;
    }

    updateTheme();
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="bg-animation" aria-hidden="true"></div>
      <div className="blueprint-grid" aria-hidden="true" ref={blueprintRef}></div>
      <div className="cursor-spotlight" aria-hidden="true" ref={spotlightRef}></div>
      <div className="scroll-progress" aria-hidden="true" ref={scrollProgressRef}>
        <span></span>
      </div>
      {tapEffect && (
        <img
          key={tapEffect.id}
          className="tap-monogram"
          src={`/images/cursor-${theme}.png`}
          alt=""
          aria-hidden="true"
          style={{ left: tapEffect.x, top: tapEffect.y }}
          onAnimationEnd={() => setTapEffect(null)}
        />
      )}

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" tabIndex="-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer theme={theme} />

      <button
        className={`scroll-to-top${showScrollTop ? ' visible' : ''}`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        onClick={() => {
          const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
    </>
  );
}

export default App;
