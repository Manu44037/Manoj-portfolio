// Portfolio JavaScript - Interactivity & Animations
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all functionality
  initSmoothScroll();
  initScrollReveal();
  initActiveNav();
  initProgressBars();
  initCounterAnimations();
  initFilterButtons();
});

// Smooth scroll for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerHeight = document.querySelector('header')?.offsetHeight || 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Scroll reveal animation on intersect
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.project-card, .skill-category, .about-skills span');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
  });
}

// Highlight active nav link based on scroll position
function initActiveNav() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentSection = entry.target;
          const sectionId = currentSection.getAttribute('id');

          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
}

// Progress bar animation when skills scroll into view
function initProgressBars() {
  const progressBars = document.querySelectorAll('.skill-bar .progress div');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.getAttribute('style');
        // Extract percentage from style or use data attribute
        const bar = entry.target.parentElement.parentElement;
        const percent = bar?.querySelector('span')?.textContent?.replace('%', '') || '0';
        entry.target.style.width = percent + '%';
      }
    });
  }, {
    threshold: 0.5
  });

  progressBars.forEach(bar => barObserver.observe(bar));
}

// Counter animations for numbers (if added later)
function initCounterAnimations() {
  // Placeholder for future counter animations
}

// Project filter buttons (if more projects added later)
function initFilterButtons() {
  // Placeholder for project filtering
}