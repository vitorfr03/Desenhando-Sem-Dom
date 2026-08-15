/* ==========================================================================
   DESENHANDO SEM DOM - INTERACTIVE SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Promotional Countdown Timer
  const timerElement = document.getElementById('promo-timer');
  if (timerElement) {
    let totalSeconds = 15 * 60 + 37; // 15 mins 37 secs initial
    
    const updateTimer = () => {
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      timerElement.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      
      if (totalSeconds > 0) {
        totalSeconds--;
      } else {
        totalSeconds = 15 * 60; // reset
      }
    };
    
    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // 2. Modules Accordion Interactivity
  const moduleCards = document.querySelectorAll('.module-card');
  moduleCards.forEach((card, index) => {
    const header = card.querySelector('.module-header');
    
    // Open first module by default
    if (index === 0) {
      card.classList.add('active');
    }

    header.addEventListener('click', () => {
      const isActive = card.classList.contains('active');
      
      // Close all other cards for clean accordion feel
      moduleCards.forEach(c => c.classList.remove('active'));
      
      if (!isActive) {
        card.classList.add('active');
      }
    });
  });

  // 3. FAQ Accordion Interactivity
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 4. Sticky Bottom CTA Bar for Mobile Devices
  const stickyBar = document.getElementById('sticky-cta-bar');
  const heroSection = document.getElementById('hero');

  if (stickyBar && heroSection) {
    window.addEventListener('scroll', () => {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      if (window.scrollY > heroBottom - 100) {
        stickyBar.classList.add('visible');
      } else {
        stickyBar.classList.remove('visible');
      }
    });
  }

  // 5. Smooth Scroll for Navigation Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
