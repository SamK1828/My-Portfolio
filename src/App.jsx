import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { SiCodechef, SiGeeksforgeeks, SiLeetcode } from 'react-icons/si';
import Navbar from './components/Navbar.jsx';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [typedRole, setTypedRole] = useState('Java Backend Developer');
  const scrollProgressRef = useRef(null);
  const themeTransitionTimeout = useRef(null);
  const [theme, setTheme] = useState(
    () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
  );

  useEffect(() => () => window.clearTimeout(themeTransitionTimeout.current), []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const updateTheme = () => {
      root.dataset.theme = nextTheme;
      flushSync(() => setTheme(nextTheme));
    };

    window.clearTimeout(themeTransitionTimeout.current);

    if (!reducedMotion && document.startViewTransition) {
      document.startViewTransition(updateTheme);
      return;
    }

    if (!reducedMotion) {
      root.classList.add('theme-transition');
      themeTransitionTimeout.current = window.setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 700);
    }
    updateTheme();
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) favicon.href = `/images/logo-${theme}.png`;
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch (error) {
      console.error('Unable to save the portfolio theme preference.', error);
    }
  }, [theme]);

  useEffect(() => {
    if (
      !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return undefined;

    const targets = document.querySelectorAll(
      '.section-header, .about-card-full, .resume-card, .skill-card, .project-card, .achievement-card, .contact-card, .contact-cta, .footer-brand, .footer-column',
    );
    const siblingCounts = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    targets.forEach((target) => {
      const siblingIndex = siblingCounts.get(target.parentElement) ?? 0;
      siblingCounts.set(target.parentElement, siblingIndex + 1);
      target.style.setProperty('--reveal-delay', `${(siblingIndex % 4) * 90}ms`);
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => {
        target.classList.remove('reveal-on-scroll', 'is-visible');
        target.style.removeProperty('--reveal-delay');
      });
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const roles = [
      'Java Backend Developer',
      'Software Engineer',
      'Spring Boot Developer',
      'REST API Developer',
      'Java Programmer',
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    const type = () => {
      const currentRole = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      setTypedRole(currentRole.substring(0, charIndex));
      let delay = deleting ? 75 : 150;

      if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        delay = 2000;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 500;
      }

      timeoutId = window.setTimeout(type, delay);
    };

    timeoutId = window.setTimeout(type, 1000);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.skill-card');
    const setSkillWidth = (card) => {
      const progress = card.querySelector('.skill-progress');
      const level = Number(progress?.dataset.skill);
      if (!progress || !Number.isFinite(level) || level < 0 || level > 100) return;
      progress.style.setProperty('--skill-width', `${level}%`);
      progress.style.width = `${level}%`;
    };

    if (!('IntersectionObserver' in window)) {
      cards.forEach(setSkillWidth);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setSkillWidth(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const background = document.getElementById('bgAnimation');
    if (!background || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timeouts = new Set();
    const colors = ['var(--primary-color)', 'var(--secondary-color)', 'var(--accent-color)'];
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
      particle.style.animationDelay = `${Math.random() * 20}s`;
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 3 + 1;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      background.appendChild(particle);

      const timeoutId = window.setTimeout(() => {
        particle.remove();
        timeouts.delete(timeoutId);
      }, 25000);
      timeouts.add(timeoutId);
    };

    const intervalId = window.setInterval(createParticle, 2000);
    for (let index = 0; index < 10; index += 1) {
      timeouts.add(window.setTimeout(createParticle, index * 200));
    }

    return () => {
      window.clearInterval(intervalId);
      timeouts.forEach(window.clearTimeout);
      background.replaceChildren();
    };
  }, []);

  useEffect(() => {
    const handleClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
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

  return (
    <>
    
  
    
  
    <div className={'bg-animation'} id={'bgAnimation'}></div>
    

    <div className={'scroll-progress'} aria-hidden={'true'} ref={scrollProgressRef}>
      <span></span>
    </div>

  
    
  
    <Navbar theme={theme} onToggleTheme={toggleTheme} />
    

  
    
  
    <section className={'hero'} id={'home'}>
      
    
      <div className={'hero-container'}>
        
      
        <div className={'hero-content'}>
          
        
          <div className={'hero-text'}>
            
          
            <h1 className={'hero-title'}>
              
            
              <span className={'text-gradient'}>
                Samarth Deelip Kalegaonkar
              </span>
              
          
            </h1>
            
          
            <p className={'hero-subtitle'}>
              Java Backend Developer
            </p>
            
          
            <div className={'typing-animation'}>
              
            
              <span className={'typing-text'}>{typedRole}</span>
              
            
              <span className={'cursor'}></span>
              
          
            </div>
            
          
            <p className={'hero-description'}>
              
            Java backend developer with practical experience in Spring Boot,
            Spring Data JPA, Spring Security, and AOP. Skilled in building REST
            APIs, tested code, and secure enterprise applications.
          
            </p>
            
          
            <div className={'hero-buttons'}>
              
            
              <a href={'#contact'} className={'btn btn-primary'}>
                
              
                <i className={'fas fa-handshake'}></i>
                
              
                <span>
                  Hire Me
                </span>
                
            
              </a>
              
            
              <a href={'/files/SamarthDeelipKalegaonkarResume.pdf'} className={'btn btn-secondary'} download>
                
              
                <i className={'fas fa-download'}></i>
                
              
                <span>
                  Download CV
                </span>
                
            
              </a>
              
          
            </div>
            
          
            <div className={'social-links'}>
              
            
              <a href={'https://github.com/SamK1828'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'GitHub'}>
                
              
                <i className={'fab fa-github'}></i>
                
            
              </a>
              
            
              <a href={'https://www.linkedin.com/in/samarth-deelip-kalegaonkar/'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'LinkedIn'}>
                
              
                <i className={'fab fa-linkedin-in'}></i>
                
            
              </a>
              
            
              <a href={'mailto:kalegaonkarsamarth@gmail.com'} className={'social-link'} aria-label={'Email'}>
                
              
                <i className={'fas fa-envelope'}></i>
                
            
              </a>

              <a href={'https://www.hackerrank.com/SDKSamarth117'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'HackerRank'}>
                <i className={'fab fa-hackerrank'} aria-hidden={'true'}></i>
              </a>

              <a href={'https://leetcode.com/u/SDKSamarth117/'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'LeetCode'}>
                <SiLeetcode aria-hidden={'true'} />
              </a>

              <a href={'https://www.codechef.com/users/code_sam1828'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'CodeChef'}>
                <SiCodechef aria-hidden={'true'} />
              </a>

              <a href={'https://auth.geeksforgeeks.org/user/kalegaonkacugn'} className={'social-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'GeeksforGeeks'}>
                <SiGeeksforgeeks aria-hidden={'true'} />
              </a>

            </div>
            
        
          </div>
          
      
        </div>
        
      
        <div className={'hero-image'}>
          
        
          <div className={'image-container'}>
            
          
            <div className={'rotating-border'}></div>
            
          
            <div className={'profile-wrapper'}>
              
            
              <img src={'/images/Profile.jpeg'} alt={'Samarth Deelip Kalegaonkar'} className={'profile-image'} />
              
          
            </div>
            
        
          </div>
          
        
          
        
          <div className={'floating-element java-icon'}>
            
          
            <i className={'fab fa-java'}></i>
            
        
          </div>
          
        
          <div className={'floating-element spring-icon'}>
            
          
            <i className={'fas fa-leaf'}></i>
            
        
          </div>
          
        
          <div className={'floating-element database-icon'}>
            
          
            <i className={'fas fa-database'}></i>
            
        
          </div>
          
        
          <div className={'floating-element python-icon'}>
            
          
            <i className={'fab fa-python'}></i>
            
        
          </div>
          
        
          <div className={'floating-element react-icon'}>
            
          
            <i className={'fab fa-react'}></i>
            
        
          </div>
          
      
        </div>
        
    
      </div>
      
    
      
    
      <div className={'scroll-indicator'}>
        
      
        <div className={'scroll-arrow'}></div>
        
      
        <span>
          Scroll Down
        </span>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <section className={'section about-section'} id={'about'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            About Me
          </h2>
          
        
          <p className={'section-subtitle'}>
            
          Get to know more about my journey and background
        
          </p>
          
      
        </div>
        
      
        <div className={'about-content-single'}>
          
        
          <div className={'about-text-full'}>
            
          
            <div className={'about-card-full'}>
              
            
              <div className={'card-header'}>
                
              
                <i className={'fas fa-user-tie'}></i>
                
              
                <h3>
                  Professional Profile
                </h3>
                
            
              </div>
              
            
              <div className={'about-description'}>
                
              
                <p>
                  
                I'm a Computer Science and Engineering graduate and Java
                backend developer. I build applications and REST APIs with
                Java, Spring Boot, Spring Data JPA, Spring Security, and AOP.
              
                </p>
                
              
                <p>
                  
                At Cognizant, I contribute to enterprise application delivery
                and Spring Boot vulnerability remediation, while gaining
                hands-on experience with CI/CD and release workflows.
              
                </p>
                
            
              </div>
              

            
              <div className={'personal-info'}>
                
              
                <div className={'info-grid'}>
                  
                
                  <div className={'info-item'}>
                    
                  
                    <i className={'fas fa-graduation-cap'}></i>
                    
                  
                    <div>
                      
                    
                      <strong>
                        Degree
                      </strong>
                      
                    
                      <span>
                        B.Tech in Computer Science &amp; Engineering
                      </span>
                      
                  
                    </div>
                    
                
                  </div>
                  
                
                  <div className={'info-item'}>
                    
                  
                    <i className={'fas fa-phone'}></i>
                    
                  
                    <div>
                      
                    
                      <strong>
                        Phone
                      </strong>
                      
                    
                      <a href={'tel:+918766431527'}>
                        +91 8766431527
                      </a>
                      
                  
                    </div>
                    
                
                  </div>
                  
                
                  <div className={'info-item'}>
                    
                  
                    <i className={'fas fa-envelope'}></i>
                    
                  
                    <div>
                      
                    
                      <strong>
                        Email
                      </strong>
                      
                    
                      <a href={'mailto:kalegaonkarsamarth@gmail.com'}>
                        kalegaonkarsamarth@gmail.com
                      </a>
                      
                  
                    </div>
                    
                
                  </div>
                  
                
                  <div className={'info-item'}>
                    
                  
                    <i className={'fas fa-map-marker-alt'}></i>
                    
                  
                    <div>
                      
                    
                      <strong>
                        Location
                      </strong>
                      
                    
                      <span>
                        Hyderabad, Telangana
                      </span>
                      
                  
                    </div>
                    
                
                  </div>
                  
                
                  <div className={'info-item'}>
                    
                  
                    <i className={'fas fa-briefcase'}></i>
                    
                  
                    <div>
                      
                    
                      <strong>
                        Current Role
                      </strong>
                      
                    
                      <span>
                        Programmer Analyst Trainee at Cognizant
                      </span>
                      
                  
                    </div>
                    
                
                  </div>
                  
              
                </div>
                
            
              </div>
              
          
            </div>
            
        
          </div>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    <section className={'section experience-section'} id={'experience'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Professional Experience
          </h2>
          
        
          <p className={'section-subtitle'}>
            Building reliable software through enterprise delivery and hands-on development
          </p>
          
      
        </div>
        
      
        <div className={'resume-card-grid'}>
          
        
          <article className={'resume-card'}>
            
          
            <div className={'resume-card-header'}>
              
            
              <div>
                
              
                <h3>
                  Programmer Analyst Trainee
                </h3>
                
              
                <p className={'resume-card-organization'}>
                  Cognizant
                </p>
                
            
              </div>
              
            
              <span className={'resume-card-icon'}>
                <i className={'fas fa-briefcase'} aria-hidden={'true'}></i>
              </span>
              
          
            </div>
            
          
            <p className={'resume-card-meta'}>
              December 2025 – Present
            </p>
            
          
            <ul>
              
            
              <li>
                Contribute to application development and delivery for an enterprise client engagement.
              </li>
              
            
              <li>
                Support Spring Boot vulnerability remediation to improve application security and reliability.
              </li>
              
            
              <li>
                Use Jira for issue tracking and work with CI/CD delivery workflows involving Jenkins, Spinnaker, and Bitbucket.
              </li>
              
            
              <li>
                Collaborate across teams and participate in enterprise release processes.
              </li>
              
          
            </ul>
            
        
          </article>
          
        
          <article className={'resume-card'}>
            
          
            <div className={'resume-card-header'}>
              
            
              <div>
                
              
                <h3>
                  Java Development Intern
                </h3>
                
              
                <p className={'resume-card-organization'}>
                  Infosys Springboard
                </p>
                
            
              </div>
              
            
              <span className={'resume-card-icon'}>
                <i className={'fas fa-laptop-code'} aria-hidden={'true'}></i>
              </span>
              
          
            </div>
            
          
            <p className={'resume-card-meta'}>
              Internship
            </p>
            
          
            <ul>
              
            
              <li>
                Built a hospital management system using Java, Spring Boot, Thymeleaf, and MySQL.
              </li>
              
            
              <li>
                Implemented appointment scheduling and doctor management modules and completed the project review.
              </li>
              
          
            </ul>
            
        
          </article>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    <section className={'section education-section'} id={'education'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Education
          </h2>
          
        
          <p className={'section-subtitle'}>
            Academic background
          </p>
          
      
        </div>
        
      
        <div className={'resume-card-grid'}>
          
        
          <article className={'resume-card'}>
            
          
            <div className={'resume-card-header'}>
              
            
              <div>
                
              
                <h3>
                  B.Tech, Computer Science &amp; Engineering
                </h3>
                
              
                <p className={'resume-card-organization'}>
                  CSMSS Chh. Shahu College of Engineering
                </p>
                
            
              </div>
              
            
              <span className={'resume-card-icon'}>
                <i className={'fas fa-graduation-cap'} aria-hidden={'true'}></i>
              </span>
              
          
            </div>
            
          
            <p className={'resume-card-meta'}>
              DBATU, Lonere, Maharashtra | 2021–2025
            </p>
            
          
            <p>
              CGPA: 7.59
            </p>
            
        
          </article>
          
        
          <article className={'resume-card'}>
            
          
            <div className={'resume-card-header'}>
              
            
              <div>
                
              
                <h3>
                  Higher Secondary Education
                </h3>
                
              
                <p className={'resume-card-organization'}>
                  Shiv Chhatrapati College, Chh. Sambhaji Nagar
                </p>
                
            
              </div>
              
            
              <span className={'resume-card-icon'}>
                <i className={'fas fa-book-open'} aria-hidden={'true'}></i>
              </span>
              
          
            </div>
            
          
            <p className={'resume-card-meta'}>
              Maharashtra State Board | 2019–2021
            </p>
            
          
            <p>
              Percentage: 91.50%
            </p>
            
        
          </article>
          
        
          <article className={'resume-card'}>
            
          
            <div className={'resume-card-header'}>
              
            
              <div>
                
              
                <h3>
                  Secondary Education
                </h3>
                
              
                <p className={'resume-card-organization'}>
                  Podar International School, Chh. Sambhaji Nagar
                </p>
                
            
              </div>
              
            
              <span className={'resume-card-icon'}>
                <i className={'fas fa-school'} aria-hidden={'true'}></i>
              </span>
              
          
            </div>
            
          
            <p className={'resume-card-meta'}>
              CBSE | 2018–2019
            </p>
            
          
            <p>
              Percentage: 86.66%
            </p>
            
        
          </article>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <section className={'section skills-section'} id={'skills'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Technical Skills
          </h2>
          
        
          <p className={'section-subtitle'}>
            
          Technologies and tools I work with to build amazing applications
        
          </p>
          
      
        </div>
        
      
        <div className={'skills-grid-3col'}>
          
        
          
        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon java-skill'}>
              
            
              <i className={'fab fa-java'}></i>
              
          
            </div>
            
          
            <h4>
              Java &amp; Backend Development
            </h4>
            
          
            <p>
              
            Java, Spring Boot, Spring MVC, Spring Data JPA, Spring Cloud,
            Hibernate, REST API design, microservices, and AOP. Apply OOP,
            SOLID principles, and object-oriented design.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'90'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              90%
            </div>
            
        
          </div>
          

        
          
        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon database-skill'}>
              
            
              <i className={'fas fa-database'}></i>
              
          
            </div>
            
          
            <h4>
              Databases &amp; Persistence
            </h4>
            
          
            <p>
              
            MySQL and H2 with Spring Data JPA and Hibernate for application
            persistence and relational data management.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'85'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              85%
            </div>
            
        
          </div>
          

        
          
        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon frontend-skill'}>
              
            
              <i className={'fab fa-js-square'}></i>
              
          
            </div>
            
          
            <h4>
              Frontend &amp; Integrations
            </h4>
            
          
            <p>
              
            React, Thymeleaf, Tailwind CSS, and Google Maps API for responsive
            interfaces and frontend integrations.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'80'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              80%
            </div>
            
        
          </div>
          

        
          
        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon python-skill'}>
              
            
              <i className={'fab fa-python'}></i>
              
          
            </div>
            
          
            <h4>
              Python &amp; Computer Vision
            </h4>
            
          
            <p>
              
            Python and OpenCV, with project experience in CNN-based image
            classification and LBPH facial recognition.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'75'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              75%
            </div>
            
        
          </div>
          

        
          
        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon tools-skill'}>
              
            
              <i className={'fas fa-tools'}></i>
              
          
            </div>
            
          
            <h4>
              Testing &amp; API Tools
            </h4>
            
          
            <p>
              
            JUnit 5 and Mockito for testing; Postman for API checks; Maven and
            Eclipse for development and builds.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'85'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              85%
            </div>
            
        
          </div>
          

        
          
        
          

        
          

        
          <div className={'skill-card'}>
            
          
            <div className={'skill-icon react-skill'}>
              
            
              <i className={'fab fa-react'}></i>
              
          
            </div>
            
          
            <h4>
              Delivery &amp; Collaboration
            </h4>
            
          
            <p>
              
            Jenkins, Spinnaker, Jira, Git, GitHub, and Bitbucket. Familiar with
            CI/CD, SDLC, and vulnerability remediation. Communicate effectively
            with teams and clients, with strengths in problem solving, rapid
            learning, attention to detail, reliability, adaptability, and
            time management and task coordination.
          
            </p>
            
          
            <div className={'skill-bar'}>
              
            
              <div className={'skill-progress'} data-skill={'70'}></div>
              
          
            </div>
            
          
            <div className={'skill-percentage'}>
              70%
            </div>
            
        
          </div>
          
        
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <section className={'section projects-section'} id={'projects'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Featured Projects
          </h2>
          
        
          <p className={'section-subtitle'}>
            
          Showcasing my technical expertise and problem-solving skills
        
          </p>
          
      
        </div>
        
      
        <div className={'projects-grid'}>
          
        
          
        
          

        
          <div className={'project-card featured'}>
            
          
            <div className={'project-image'}>
              
            
              <div className={'project-overlay'}>
                
              
                <div className={'project-links'}>
                  
                
                  
                
                  <a href={'https://github.com/SamK1828/Smart-Contact-Manager'} className={'project-link github-link'} target={'_blank'} rel={'noopener noreferrer'} title={'View Source Code'}>
                    
                  
                    <i className={'fab fa-github'}></i>
                    
                
                  </a>
                  
              
                </div>
                
            
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-address-book'}></i>
                
            
              </div>
              
            
              
            
              <div className={'project-status-badge demo-badge in-progress'}>
                
              
                <i className={'fas fa-circle'}></i>
                
              
                <span>
                  In Progress
                </span>
                
            
              </div>
              
          
            </div>
            

          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <div className={'project-title-section'}>
                  
                
                  <h3>
                    Smart Contact Manager
                  </h3>
                  
                
                  <span className={'project-status featured-project'}>
                    Featured
                  </span>
                  
              
                </div>
                
              
                
              
                <div className={'project-quick-actions'}>
                  
                
                  <a href={'https://github.com/SamK1828/Smart-Contact-Manager'} className={'quick-action-btn github-btn'} target={'_blank'} rel={'noopener noreferrer'} title={'GitHub Repository'}>
                    
                  
                    <i className={'fab fa-github'}></i>
                    
                
                  </a>
                  
              
                </div>
                
            
              </div>
              

            
              <p>
                
              A comprehensive full-stack Spring Boot application featuring
              user authentication, contact management with CRUD operations,
              secure data handling, and responsive Bootstrap UI. Implements
              modern web security practices.
            
              </p>
              

            
              
            
              <div className={'project-features'}>
                
              
                <div className={'feature-item'}>
                  
                
                  <i className={'fas fa-shield-alt'}></i>
                  
                
                  <span>
                    Secure Authentication
                  </span>
                  
              
                </div>
                
              
                <div className={'feature-item'}>
                  
                
                  <i className={'fas fa-database'}></i>
                  
                
                  <span>
                    CRUD Operations
                  </span>
                  
              
                </div>
                
              
                <div className={'feature-item'}>
                  
                
                  <i className={'fas fa-mobile-alt'}></i>
                  
                
                  <span>
                    Responsive Design
                  </span>
                  
              
                </div>
                
            
              </div>
              

            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag java-tag'}>
                  Java
                </span>
                
              
                <span className={'tech-tag spring-tag'}>
                  Spring Boot
                </span>
                
              
                <span className={'tech-tag thymeleaf-tag'}>
                  Thymeleaf
                </span>
                
              
                <span className={'tech-tag mysql-tag'}>
                  MySQL
                </span>
                
              
                <span className={'tech-tag bootstrap-tag'}>
                  Bootstrap
                </span>
                
            
              </div>
              

            
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-star'}></i>
                  
                
                  <span>
                    Full Stack Java
                  </span>
                  
              
                </div>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-shield-alt'}></i>
                  
                
                  <span>
                    Secure
                  </span>
                  
              
                </div>
                
              
                
            
              </div>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'project-card'}>
            
          
            <div className={'project-image'}>
              <div className={'project-overlay'}>
                <div className={'project-links'}>
                  <a
                    href={'https://github.com/SamK1828/Potato-Leaf-Disease-Detection'}
                    className={'project-link'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    aria-label={'View Potato Leaf Disease Detection on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-graduation-cap'}></i>
                
            
              </div>
              
          
            </div>
            
          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <h3>
                  Potato Leaf Disease Detection
                </h3>
                
                <div className={'project-quick-actions'}>
                  <a
                    href={'https://github.com/SamK1828/Potato-Leaf-Disease-Detection'}
                    className={'quick-action-btn github-btn'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    title={'GitHub Repository'}
                    aria-label={'View Potato Leaf Disease Detection on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
            
              </div>
              
            
              <p>
                
              Built a CNN-based potato leaf disease detector with a Flask web
              app. Integrated REST APIs and validated the model with testing
              and API checks.
            
              </p>
              
            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag python-tag'}>
                  Python
                </span>
                
              
                <span className={'tech-tag'}>
                  CNN
                </span>
                
              
                <span className={'tech-tag'}>
                  Flask
                </span>
                
              
                <span className={'tech-tag'}>
                  REST API
                </span>
                
            
              </div>
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-eye'}></i>
                  
                
                  <span>
                    Computer Vision
                  </span>
                  
              
                </div>
                
            
              </div>
              
          
            </div>
            
        
          </div>
          

        
          <div className={'project-card'}>
            
          
            <div className={'project-image'}>
              <div className={'project-overlay'}>
                <div className={'project-links'}>
                  <a
                    href={'https://github.com/SamK1828/My-Portfolio'}
                    className={'project-link'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    aria-label={'View Modern Portfolio Website on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-chart-line'}></i>
                
            
              </div>
              
          
            </div>
            
          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <h3>
                  Modern Portfolio Website
                </h3>
                
                <div className={'project-quick-actions'}>
                  <a
                    href={'https://github.com/SamK1828/My-Portfolio'}
                    className={'quick-action-btn github-btn'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    title={'GitHub Repository'}
                    aria-label={'View Modern Portfolio Website on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
            
              </div>
              
            
              <p>
                
              Contemporary React portfolio website featuring responsive
              design, smooth animations, and professional project showcases.
            
              </p>
              
            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag react-tag'}>
                  React
                </span>
                
              
                <span className={'tech-tag'}>
                  Vite
                </span>
                
              
                <span className={'tech-tag css-tag'}>
                  CSS3
                </span>
                
              
                <span className={'tech-tag js-tag'}>
                  Framer Motion
                </span>
                
            
              </div>
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-star'}></i>
                  
                
                  <span>
                    Full Stack Java
                  </span>
                  
              
                </div>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-mobile-alt'}></i>
                  
                
                  <span>
                    Responsive
                  </span>
                  
              
                </div>
                
              
                <div className={'stat deployment-status'}>
                  
                
                  <i className={'fas fa-cloud'}></i>
                  
                
                  <span>
                    Deployed
                  </span>
                  
              
                </div>
                

            
              </div>
              
          
            </div>
            
        
          </div>
          

        
          

        
          <div className={'project-card'}>
            
          
            <div className={'project-image'}>
              <div className={'project-overlay'}>
                <div className={'project-links'}>
                  <a
                    href={'https://github.com/SamK1828/Facial-Recognition-Attendance-System'}
                    className={'project-link'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    aria-label={'View Facial Recognition Attendance System on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-robot'}></i>
                
            
              </div>
              
          
            </div>
            
          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <h3>
                  Facial Recognition Attendance System
                </h3>
                
                <div className={'project-quick-actions'}>
                  <a
                    href={'https://github.com/SamK1828/Facial-Recognition-Attendance-System'}
                    className={'quick-action-btn github-btn'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    title={'GitHub Repository'}
                    aria-label={'View Facial Recognition Attendance System on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
              
                
            
              </div>
              
            
              <p>
                
              Built a facial recognition attendance system using the LBPH
              algorithm, with a Python GUI and MySQL integration for attendance
              and user data.
            
              </p>
              
            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag python-tag'}>
                  Python
                </span>
                
              
                <span className={'tech-tag opencv-tag'}>
                  OpenCV
                </span>
                
              
                <span className={'tech-tag'}>
                  LBPH
                </span>
                
              
                <span className={'tech-tag mysql-tag'}>
                  MySQL
                </span>
                
              
                <span className={'tech-tag'}>
                  Python GUI
                </span>
                
            
              </div>
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-brain'}></i>
                  
                
                  <span>
                    AI Powered
                  </span>
                  
              
                </div>
                
            
              </div>
              
          
            </div>
            
        
          </div>
          

        
          <div className={'project-card'}>
            
          
            <div className={'project-image'}>
              
            
              <div className={'project-overlay'}>
                
              
                <div className={'project-links'}>
                  
                
                  <a href={'https://github.com/SamK1828/React-SpringBoot-Student-Manager'} className={'project-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'View React and Spring Boot Student Manager on GitHub'}>
                    
                  
                    <i className={'fab fa-github'}></i>
                    
                
                  </a>
                  
              
                </div>
                
            
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-graduation-cap'}></i>
                
            
              </div>
              
          
            </div>
            
          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <h3>
                  React + Spring Boot Student Manager
                </h3>
                
                <div className={'project-quick-actions'}>
                  <a
                    href={'https://github.com/SamK1828/React-SpringBoot-Student-Manager'}
                    className={'quick-action-btn github-btn'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    title={'GitHub Repository'}
                    aria-label={'View React and Spring Boot Student Manager on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
            
              </div>
              
            
              <p>
                
              Major project built by a team of four: a Spring Boot backend
              integrated with a React frontend and a responsive Tailwind CSS
              interface.
            
              </p>
              
            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag java-tag'}>
                  Java
                </span>
                
              
                <span className={'tech-tag spring-tag'}>
                  Spring Boot
                </span>
                
              
                <span className={'tech-tag react-tag'}>
                  React
                </span>
                
              
                <span className={'tech-tag'}>
                  Tailwind CSS
                </span>
                
            
              </div>
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-users'}></i>
                  
                
                  <span>
                    Team of 4
                  </span>
                  
              
                </div>
                
            
              </div>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'project-card'}>
            
          
            <div className={'project-image'}>
              
            
              <div className={'project-overlay'}>
                
              
                <div className={'project-links'}>
                  
                
                  <a href={'https://github.com/springboardmentor414/CareAndCureHospitalManagementApp'} className={'project-link'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'View Care and Cure Hospital Management System on GitHub'}>
                    
                  
                    <i className={'fab fa-github'}></i>
                    
                
                  </a>
                  
              
                </div>
                
            
              </div>
              
            
              <div className={'project-icon'}>
                
              
                <i className={'fas fa-hospital'}></i>
                
            
              </div>
              
          
            </div>
            
          
            <div className={'project-content'}>
              
            
              <div className={'project-header'}>
                
              
                <h3>
                  Care and Cure Hospital Management System
                </h3>
                
                <div className={'project-quick-actions'}>
                  <a
                    href={'https://github.com/springboardmentor414/CareAndCureHospitalManagementApp'}
                    className={'quick-action-btn github-btn'}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    title={'GitHub Repository'}
                    aria-label={'View Care and Cure Hospital Management System on GitHub'}
                  >
                    <i className={'fab fa-github'} aria-hidden={'true'}></i>
                  </a>
                </div>
            
              </div>
              
            
              <p>
                
              Internship project built with Java, Spring Boot, Thymeleaf, and
              MySQL. Implemented appointment scheduling and doctor management
              modules and completed the project review.
            
              </p>
              
            
              <div className={'tech-stack'}>
                
              
                <span className={'tech-tag java-tag'}>
                  Java
                </span>
                
              
                <span className={'tech-tag spring-tag'}>
                  Spring Boot
                </span>
                
              
                <span className={'tech-tag thymeleaf-tag'}>
                  Thymeleaf
                </span>
                
              
                <span className={'tech-tag mysql-tag'}>
                  MySQL
                </span>
                
            
              </div>
              
            
              <div className={'project-stats'}>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-calendar-check'}></i>
                  
                
                  <span>
                    Appointment Scheduling
                  </span>
                  
              
                </div>
                
              
                <div className={'stat'}>
                  
                
                  <i className={'fas fa-user-md'}></i>
                  
                
                  <span>
                    Doctor Management
                  </span>
                  
              
                </div>
                
            
              </div>
              
          
            </div>
            
        
          </div>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <section className={'section achievements-section'} id={'achievements'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Achievements &amp; Certifications
          </h2>
          
        
          <p className={'section-subtitle'}>
            Certifications in programming, databases, and software development
          </p>
          
      
        </div>
        
      
        <div className={'achievements-grid'}>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon java-cert'}>
              
            
              <i className={'fab fa-java'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                NPTEL - Programming in Java
              </h3>
              
            
              <p>
                Programming in Java certification from NPTEL.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fas fa-university'}></i>
                  NPTEL
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS102S5373027510018913'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon programming-cert'}>
              
            
              <i className={'fas fa-code'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                Problem Solving through Programming in C
              </h3>
              
            
              <p>
                NPTEL certification in programming fundamentals and problem solving.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fas fa-university'}></i>
                  NPTEL
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL22CS45S2311156302102787'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon database-skill'}>
              
            
              <i className={'fas fa-database'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                NPTEL - Database Management Systems
              </h3>
              
            
              <p>
                Database Management Systems certification from NPTEL.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fas fa-university'}></i>
                  NPTEL
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://archive.nptel.ac.in/content/noc/NOC23/SEM2/Ecertificates/106/noc23-cs79/Course/NPTEL23CS79S3493044210062979.pdf'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon java-cert'}>
              
            
              <i className={'fab fa-java'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                Java Foundation Certification
              </h3>
              
            
              <p>
                Java Foundation certification from Infosys Springboard.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fas fa-university'}></i>
                  Infosys Springboard
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://drive.google.com/file/d/1mSc29dn2e-mOQtyJ4msHy8a7KYXycHYy/view?usp=drive_link'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon python-skill'}>
              
            
              <i className={'fab fa-python'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                Python Foundation Certification
              </h3>
              
            
              <p>
                Python Foundation certification from Infosys Springboard.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fas fa-university'}></i>
                  Infosys Springboard
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://drive.google.com/file/d/1g0ixw_mjmIOLW0PeGiM3t9PBuI2liAwV/view?usp=sharing'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon java-cert'}>
              
            
              <i className={'fab fa-java'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                Java Data Structures
              </h3>
              
            
              <p>
                Java Data Structures certificate from LinkedIn Learning.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fab fa-linkedin'}></i>
                  LinkedIn Learning
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://www.linkedin.com/learning/certificates/904553845d29d34e8cf174613f539f5c056364652df28ae35e223d7af64de8ee'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
        
          <div className={'achievement-card'}>
            
          
            <div className={'achievement-icon programming-cert'}>
              
            
              <i className={'fas fa-cubes'}></i>
              
          
            </div>
            
          
            <div className={'achievement-content'}>
              
            
              <h3>
                Java Object-Oriented Programming
              </h3>
              
            
              <p>
                Java Object-Oriented Programming certificate from LinkedIn Learning.
              </p>
              
            
              <div className={'achievement-meta'}>
                <span className={'achievement-issuer'}>
                  <i className={'fab fa-linkedin'}></i>
                  LinkedIn Learning
                </span>
              </div>
              
            
              <a className={'btn btn-outline'} href={'https://www.linkedin.com/learning/certificates/ddee3ac4e79ff842fa4f3a334d4aee4123f63ddb8f9a16f4a01538679bcf818a'} target={'_blank'} rel={'noopener noreferrer'}>
                View Certificate
              </a>
              
          
            </div>
            
        
          </div>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <section className={'section contact-section'} id={'contact'}>
      
    
      <div className={'container'}>
        
      
        <div className={'section-header'}>
          
        
          <h2 className={'section-title'}>
            Let's Work Together
          </h2>
          
        
          <p className={'section-subtitle'}>
            
          Ready to bring your ideas to life with cutting-edge technology
        
          </p>
          
      
        </div>
        
      
        <div className={'contact-content'}>
          
        
          <div className={'contact-info'}>
            
          
            <div className={'contact-card'}>
              
            
              <div className={'contact-icon email-icon'}>
                
              
                <i className={'fas fa-envelope'}></i>
                
            
              </div>
              
            
              <h4>
                Email
              </h4>
              
            
              <p>
                Drop me a line anytime
              </p>
              
            
              <a href={'mailto:kalegaonkarsamarth@gmail.com'}>
                kalegaonkarsamarth@gmail.com
              </a>
              
          
            </div>
            

          
            <div className={'contact-card'}>
              
            
              <div className={'contact-icon phone-icon'}>
                
              
                <i className={'fas fa-phone'}></i>
                
            
              </div>
              
            
              <h4>
                Phone
              </h4>
              
            
              <p>
                Call me for urgent queries
              </p>
              
            
              <a href={'tel:+918766431527'}>
                +91 8766431527
              </a>
              
          
            </div>
            

          
          </div>
          

        
          <div className={'contact-cta'}>
            
          
            <div className={'cta-content'}>
              
            
              <h3>
                Ready to Start a Project?
              </h3>
              
            
              <p>
                
              I'm always excited to work on new challenges and innovative
              projects. Let's discuss how we can bring your vision to life
              using modern technologies and best practices.
            
              </p>
              
            
              <div className={'cta-buttons'}>
                
              
                <a href={'mailto:kalegaonkarsamarth@gmail.com'} className={'btn btn-primary'}>
                  
                
                  <i className={'fas fa-envelope'}></i>
                  
                
                  <span>
                    Send Email
                  </span>
                  
              
                </a>
                
              
                <a href={'/files/SamarthDeelipKalegaonkarResume.pdf'} className={'btn btn-secondary'} download>
                  
                
                  <i className={'fas fa-download'}></i>
                  
                
                  <span>
                    Download Resume
                  </span>
                  
              
                </a>
                
            
              </div>
      
            </div>
            
        
          </div>
          
          <div className={'contact-card contact-location'}>
            <div className={'contact-icon location-icon'}>
              <i className={'fas fa-map-marker-alt'} aria-hidden={'true'}></i>
            </div>
            <h4>Location</h4>
            <p>Based in Telangana</p>
            <span>Hyderabad, India</span>
          </div>
          
      
        </div>
        
    
      </div>
      
  
    </section>
    

  
    
  
    <footer className={'footer'}>
      
    
      <div className={'footer-content'}>
        
      
        <div className={'footer-main'}>
          
        
          <div className={'footer-brand'}>
            
          
            <div className={'footer-logo'}>
              
            
              <img src={`/images/logo-${theme}.png`} alt="" className={'footer-logo-icon'} />
              
            
              <span>
                Samarth Deelip Kalegaonkar
              </span>
              
          
            </div>
            
          
            <p>
              
            Java backend developer building Spring Boot applications, REST APIs,
            and secure, tested software.
          
            </p>
            
          
            <div className={'footer-social'}>
              
            
              <a href={'https://github.com/SamK1828'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'GitHub'}>
                
              
                <i className={'fab fa-github'}></i>
                
            
              </a>
              
            
              <a href={'https://www.linkedin.com/in/samarth-deelip-kalegaonkar/'} target={'_blank'} rel={'noopener noreferrer'} aria-label={'LinkedIn'}>
                
              
                <i className={'fab fa-linkedin-in'}></i>
                
            
              </a>

              <a href={'mailto:kalegaonkarsamarth@gmail.com'} aria-label={'Email'}>
                <i className={'fas fa-envelope'} aria-hidden={'true'}></i>
              </a>
              
            
            </div>
            
        
          </div>
          

        
          <div className={'footer-links'}>
            
          
            <div className={'footer-column'}>
              
            
              <h4>
                Navigation
              </h4>
              
            
              <ul>
                
              
                <li>
                  <a href={'#home'}>
                    Home
                  </a>
                </li>
                
              
                <li>
                  <a href={'#about'}>
                    About
                  </a>
                </li>
                
              
                <li>
                  <a href={'#experience'}>
                    Experience
                  </a>
                </li>
                
              
                <li>
                  <a href={'#education'}>
                    Education
                  </a>
                </li>
                
              
                <li>
                  <a href={'#skills'}>
                    Skills
                  </a>
                </li>
                
              
                <li>
                  <a href={'#projects'}>
                    Projects
                  </a>
                </li>
                
              
                <li>
                  <a href={'#achievements'}>
                    Achievements
                  </a>
                </li>
                
            
              </ul>
              
          
            </div>
            

          
            <div className={'footer-column'}>
              
            
              <h4>
                Contact
              </h4>
              
            
              <ul>
                
              
                <li>
                  
                
                  <i className={'fas fa-envelope'}></i>
                  
                kalegaonkarsamarth@gmail.com
              
                </li>
                
              
                <li>
                  
                
                  <i className={'fas fa-phone'}></i>
                  
                +91 8766431527
              
                </li>
                
              
                <li>
                  
                
                  <i className={'fas fa-map-marker-alt'}></i>
                  
                Hyderabad, Telangana, India
              
                </li>
                
            
              </ul>
              
          
            </div>
            
        
          </div>
          
      
        </div>
        

      
        <div className={'footer-bottom'}>
          
        
          <div className={'footer-copyright'}>
            
          
            <p>
              © 
              <span>{new Date().getFullYear()}</span>
               Samarth Deelip Kalegaonkar. All rights reserved.
            </p>
            
        
          </div>
          
        
          <div className={'footer-credits'}>
            
          
            <p>
              Built with 
              <i className={'fas fa-heart'}></i>
               using React
            </p>
            
        
          </div>
          
      
        </div>
        
    
      </div>
      
  
    </footer>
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
        <i className="fas fa-arrow-up" aria-hidden="true"></i>
      </button>

    </>
  );
}

export default App;
