const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

const menuLinks = mobileMenu.querySelectorAll('a');
menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    mobileMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

window.addEventListener('DOMContentLoaded', () => {
  const panels = document.querySelectorAll('.panel');
  panels.forEach((panel, index) => {
    panel.style.animationDelay = `${index * 0.15 + 0.1}s`;
  });

  const serviceCards = document.querySelectorAll('.service-grid .card');
  const portfolioCards = document.querySelectorAll('.portfolio-grid .portfolio-card');
  const courseCards = document.querySelectorAll('.course-grid .course-card');
  const allAnimatedCards = [...serviceCards, ...portfolioCards, ...courseCards];
  
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const index = allAnimatedCards.indexOf(card);
      const delay = (index % 4) * 0.12;
      card.style.transitionDelay = `${delay}s`;
      card.classList.add('visible');
      obs.unobserve(card);
    });
  }, {
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.15,
  });

  allAnimatedCards.forEach((card) => observer.observe(card));
});

