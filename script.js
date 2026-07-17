document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     CUSTOM INTERACTIVE CURSOR TRAILING
     ========================================================================== */
  const customCursor = document.getElementById('customCursor');
  const customCursorDot = document.getElementById('customCursorDot');
  
  if (customCursor && customCursorDot && window.matchMedia('(pointer: fine)').matches) {
    let cursorX = -100, cursorY = -100;
    let targetX = -100, targetY = -100;
    
    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      // Instantly position the inner dot
      customCursorDot.style.left = `${targetX}px`;
      customCursorDot.style.top = `${targetY}px`;
    });

    // Lagging cursor ring spring math
    const springUpdate = () => {
      const dx = targetX - cursorX;
      const dy = targetY - cursorY;
      
      cursorX += dx * 0.15;
      cursorY += dy * 0.15;
      
      customCursor.style.left = `${cursorX}px`;
      customCursor.style.top = `${cursorY}px`;
      
      requestAnimationFrame(springUpdate);
    };
    requestAnimationFrame(springUpdate);

    // Hover scale effects on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .btn, .graphic-card, .glass-card');
    hoverTargets.forEach(target => {
      target.addEventListener('mouseenter', () => {
        customCursor.style.width = '48px';
        customCursor.style.height = '48px';
        customCursor.style.borderColor = 'var(--neon-purple)';
      });
      target.addEventListener('mouseleave', () => {
        customCursor.style.width = '32px';
        customCursor.style.height = '32px';
        customCursor.style.borderColor = 'var(--neon-cyan)';
      });
    });
  } else {
    // Hide cursor elements on touch devices
    if (customCursor) customCursor.style.display = 'none';
    if (customCursorDot) customCursorDot.style.display = 'none';
  }

  /* ==========================================================================
     STICKY NAVBAR TRANSPARENCY ON SCROLL
     ========================================================================== */
  const header = document.querySelector('.navbar');
  const handleNavbarScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll();

  /* ==========================================================================
     MOBILE DRAWER MENU TOGGLE
     ========================================================================== */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      navToggle.querySelectorAll('span').forEach((el, index) => {
        if (mobileMenu.classList.contains('open')) {
          if (index === 0) el.style.transform = 'translateY(8px) rotate(45deg)';
          if (index === 1) el.style.opacity = '0';
          if (index === 2) el.style.transform = 'translateY(-8px) rotate(-45deg)';
        } else {
          el.style.transform = 'none';
          el.style.opacity = '1';
        }
      });
    });

    // Close mobile menu on clicking links
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        navToggle.querySelectorAll('span').forEach(el => {
          el.style.transform = 'none';
          el.style.opacity = '1';
        });
      });
    });
  }

  /* ==========================================================================
     SCROLL ACTIVE NAVIGATION HIGHLIGHTS
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));

  /* ==========================================================================
     SCROLL REVEAL VIEWPORT INTRUSIONS
     ========================================================================== */
  const scrollRevealTargets = document.querySelectorAll('.glass-card, .hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-ctas, .hero-socials, .graphic-card');
  
  scrollRevealTargets.forEach(el => {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  scrollRevealTargets.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     CONTACT FORM SUBMISSION WITH SUCCESS DRAWER
     ========================================================================== */
  const contactForm = document.getElementById('portfolioContactForm');
  const successPopup = document.getElementById('formSuccessPopup');

  if (contactForm && successPopup) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.btn-submit');
      const originalBtnContent = submitBtn.innerHTML;
      
      // Simulate submission loading
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="icon animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"/><path d="M4 12a8 8 0 0 1 8-8"/></svg>
        Transmitting...
      `;

      setTimeout(() => {
        // Show success card overlay
        successPopup.classList.add('show');
        contactForm.reset();
        
        // Restore button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
        
        // Hide success card after 4 seconds
        setTimeout(() => {
          successPopup.classList.remove('show');
        }, 4000);
      }, 1500);
    });
  }
});
