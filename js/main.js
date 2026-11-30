/**
 * SMIU Events Portal - Global JavaScript (main.js)
 * Sindh Madressatul Islam University
 * Handles navbar interactions, counters, scroll animations, and global behaviors.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Highlight Active Navigation Link based on Current Page
  highlightActiveNavLink();

  // 2. Navbar Scroll Effect (Adds shadow and compact padding on scroll)
  handleNavbarScroll();

  // 3. Back to Top Button
  initBackToTop();

  // 4. Animated Statistics Counter (IntersectionObserver)
  initStatsCounter();

  // 5. Dynamic Current Year in Footer
  updateCopyrightYear();
});

/**
 * Automatically detects current page filename and activates the corresponding nav link.
 */
function highlightActiveNavLink() {
  const currentPath = window.location.pathname;
  const page = currentPath.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.smiu-navbar .nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html') || (page === 'event-detail.html' && href === 'events.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Toggles navbar styling on scroll
 */
function handleNavbarScroll() {
  const navbar = document.querySelector('.smiu-navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/**
 * Initializes the smooth back-to-top floating button
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Animates numeric counters when scrolled into view
 */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (statNumbers.length === 0) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const duration = 1800; // milliseconds
          const stepTime = 25;
          const totalSteps = duration / stepTime;
          const increment = target / totalSteps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.textContent = target + '+';
              clearInterval(timer);
            } else {
              counter.textContent = Math.floor(current) + '+';
            }
          }, stepTime);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('statsSection');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/**
 * Updates footer copyright year
 */
function updateCopyrightYear() {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}
