// Modern Portfolio JavaScript

document.addEventListener("DOMContentLoaded", function () {
  initNavigation();
  initTypingAnimation();
  initSkillBars();
  initParticleBackground();
  initSmoothScrolling();
  initMobileMenu();
  initScrollToTop();
  initCurrentYear();
});

function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function updateNavigation() {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", current !== "" && link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateNavigation, { passive: true });
  updateNavigation();
}

function initTypingAnimation() {
  const typingText = document.getElementById("typingText");
  if (!typingText || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const roles = [
    "Java Full Stack Developer",
    "Software Engineer",
    "Problem Solver",
    "Tech Enthusiast",
    "Spring Boot Expert",
    "Database Designer",
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 150;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 75;
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 150;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 1000);
}

function initSkillBars() {
  const skillCards = document.querySelectorAll(".skill-card");

  function setSkillWidth(card) {
    const skillProgress = card.querySelector(".skill-progress");
    const skillLevel = Number(skillProgress?.dataset.skill);
    if (!skillProgress || !Number.isFinite(skillLevel) || skillLevel < 0 || skillLevel > 100) return;

    skillProgress.style.setProperty("--skill-width", `${skillLevel}%`);
    skillProgress.style.width = `${skillLevel}%`;
  }

  if (!("IntersectionObserver" in window)) {
    skillCards.forEach(setSkillWidth);
    return;
  }

  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setSkillWidth(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  skillCards.forEach((card) => skillObserver.observe(card));
}

function initParticleBackground() {
  const bgAnimation = document.getElementById("bgAnimation");
  if (!bgAnimation || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function createParticle() {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = Math.random() * 20 + 10 + "s";
    particle.style.animationDelay = Math.random() * 20 + "s";

    const colors = [
      "var(--primary-color)",
      "var(--secondary-color)",
      "var(--accent-color)",
    ];
    particle.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 3 + 1;
    particle.style.width = size + "px";
    particle.style.height = size + "px";

    bgAnimation.appendChild(particle);

    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, 25000);
  }

  setInterval(createParticle, 2000);

  for (let i = 0; i < 10; i++) {
    setTimeout(createParticle, i * 200);
  }
}

function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const targetSection = document.getElementById(targetId);

      if (!targetSection) return;

      e.preventDefault();
      const offsetTop = targetSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, offsetTop), behavior: reducedMotion ? "auto" : "smooth" });
    });
  });
}

function initMobileMenu() {
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
      navLinks.classList.toggle("active", !isExpanded);
      mobileToggle.classList.toggle("active", !isExpanded);
    });

    function closeMenu() {
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileToggle.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("active");
      mobileToggle.classList.remove("active");
    }

    navLinks.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        mobileToggle.focus();
      }
    });
  }
}

function initScrollToTop() {
  const scrollBtn = document.createElement("button");
  scrollBtn.type = "button";
  scrollBtn.className = "scroll-to-top";
  scrollBtn.setAttribute("aria-label", "Scroll to top");
  scrollBtn.setAttribute("aria-hidden", "true");
  scrollBtn.tabIndex = -1;
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.firstElementChild.setAttribute("aria-hidden", "true");
  document.body.appendChild(scrollBtn);

  function updateVisibility() {
    const isVisible = window.scrollY > 500;
    scrollBtn.classList.toggle("visible", isVisible);
    scrollBtn.setAttribute("aria-hidden", String(!isVisible));
    scrollBtn.tabIndex = isVisible ? 0 : -1;
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  });
}

function initCurrentYear() {
  const currentYear = document.getElementById("currentYear");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
}