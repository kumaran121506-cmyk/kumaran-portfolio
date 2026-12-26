/* ==========================================================================
   M. KUMARAN - PORTFOLIO INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. ANIMATED TYPING EFFECT (HERO SECTION)
     -------------------------------------------------------------------------- */
  const typedTextElement = document.getElementById('typedText');
  const phrases = [
    "AI & Data Science Student",
    "Machine Learning Enthusiast",
    "Future AI Engineer"
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      typedTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typedTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2200; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typedTextElement) {
    typeEffect();
  }

  /* --------------------------------------------------------------------------
     2. CUSTOM CURSOR GLOW FOLLOWER
     -------------------------------------------------------------------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  
  if (cursorGlow && window.innerWidth > 1024) {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      // Smooth interpolation (lerp)
      cursorX += (mouseX - cursorX) * 0.12;
      cursorY += (mouseY - cursorY) * 0.12;
      
      cursorGlow.style.left = `${cursorX}px`;
      cursorGlow.style.top = `${cursorY}px`;
      
      requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
  }

  /* --------------------------------------------------------------------------
     3. SCROLL PROGRESS INDICATOR & STICKY NAVBAR
     -------------------------------------------------------------------------- */
  const progressBar = document.getElementById('progressBar');
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section, footer');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Scroll progress bar
    if (progressBar && totalHeight > 0) {
      const scrollPercent = (windowScroll / totalHeight) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Sticky Navbar shadow & blur
    if (navbar) {
      if (windowScroll > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (windowScroll > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Scroll active link highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (windowScroll >= sectionTop && windowScroll < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     4. MOBILE NAVIGATION DRAWER
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinksContainer = document.getElementById('navLinks');

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
    });

    // Close menu when clicking link
    navLinksContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. INTERSECTION OBSERVER FOR SCROLL REVEAL ANIMATIONS
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // If element is an achievement counter, trigger counting
        if (entry.target.classList.contains('counter-card')) {
          animateCounter(entry.target.querySelector('.counter-number'));
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     6. ANIMATED STATISTIC COUNTERS
     -------------------------------------------------------------------------- */
  function animateCounter(counterEl) {
    if (!counterEl || counterEl.classList.contains('counted')) return;
    
    const target = parseInt(counterEl.getAttribute('data-target'), 10) || 0;
    const duration = 1800; // ms
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    counterEl.classList.add('counted');

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counterEl.textContent = `${target}+`;
        clearInterval(timer);
      } else {
        counterEl.textContent = `${Math.ceil(current)}+`;
      }
    }, stepTime);
  }

  /* --------------------------------------------------------------------------
     7. TOAST NOTIFICATION SYSTEM
     -------------------------------------------------------------------------- */
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  /* --------------------------------------------------------------------------
     8. MODALS (RESUME & PROJECT DEMOS)
     -------------------------------------------------------------------------- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalActionBtn = document.getElementById('modalActionBtn');

  function openModal(title, contentHtml) {
    if (!modalOverlay || !modalTitle || !modalBody) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = contentHtml;
    modalOverlay.classList.add('active');
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalActionBtn) modalActionBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Resume Download Button Simulation
  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      const resumeHtml = `
        <div style="border-left: 3px solid var(--primary); padding-left: 1rem; margin-bottom: 1.5rem;">
          <h4 style="color: #fff; font-size: 1.3rem;">M. Kumaran</h4>
          <p style="color: var(--primary);">B.Tech Artificial Intelligence & Data Science</p>
          <p style="font-size: 0.85rem; color: var(--text-dim);">Email: kumaran@gmail.com | Phone: +91 8056734856</p>
        </div>
        <p style="margin-bottom: 1rem;"><strong>Executive Summary:</strong> Passionate AI & Data Science student with strong foundations in Python, Machine Learning, TensorFlow, SQL, and Web Technologies. Experienced in building computer vision models and predictive pipelines.</p>
        <p style="margin-bottom: 1rem;"><strong>Core Skills:</strong> Machine Learning, Deep Learning, Data Analysis, Python, Java, C, SQL, HTML/CSS, JS, Git, VS Code.</p>
        <p style="font-size: 0.85rem; color: var(--primary);"><i class="fa-solid fa-circle-info"></i> Official resume document generated. Downloading file format...</p>
      `;
      openModal("M. Kumaran - Professional Resume Preview", resumeHtml);
      showToast("Resume preview generated successfully!");
    });
  }

  // Project Live Demo Buttons
  const demoButtons = document.querySelectorAll('.demo-btn');
  demoButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projName = btn.getAttribute('data-project') || "Project Preview";
      const demoHtml = `
        <div style="text-align: center; padding: 1.5rem 0;">
          <div style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;">
            <i class="fa-solid fa-laptop-code"></i>
          </div>
          <h4 style="color: #fff; font-size: 1.4rem; margin-bottom: 0.5rem;">${projName}</h4>
          <p style="margin-bottom: 1.5rem; color: var(--text-muted);">Interactive Live Preview & Demonstration Sandbox</p>
          <div style="padding: 1rem; background: rgba(0, 242, 254, 0.05); border: 1px dashed var(--primary); border-radius: 8px; font-family: monospace; font-size: 0.9rem; color: var(--primary);">
            [STATUS: LIVE] Interactive demo environment initialized for ${projName}.
          </div>
        </div>
      `;
      openModal(`Demo Sandbox: ${projName}`, demoHtml);
    });
  });

  /* --------------------------------------------------------------------------
     9. CONTACT FORM SUBMISSION
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const FORMSPREE_ID = 'mljnappp'; // from formspree.io
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error();
        showToast('Message sent!');
        contactForm.reset();
      } catch {
        showToast('Could not send. Please email me instead.');
      }
    });
  }

});
