/**
 * RK Decors & Designers - Main Script
 * Handles Sticky Header, Mobile Drawer, Before/After Slider, Lightbox,
 * Filterable Gallery, FAQ Accordion, and Validated WhatsApp Form.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initBeforeAfterSlider();
  initFaqAccordion();
  initContactForm();
  initLightbox();
  initProjectGallery();
  highlightActiveNav();
  initBiophilicMotion();
});

/* ==========================================================================
   1. Sticky Header
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   2. Mobile Drawer Navigation
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const closeBtn = document.querySelector('.mobile-drawer-close');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const overlay = document.querySelector('.mobile-nav-overlay');
  if (!toggleBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  const links = drawer.querySelectorAll('a');
  links.forEach(l => l.addEventListener('click', closeDrawer));
}

/* ==========================================================================
   3. Before and After Slider Component
   ========================================================================== */
function initBeforeAfterSlider() {
  const sliderContainers = document.querySelectorAll('.before-after-container');
  if (!sliderContainers.length) return;

  sliderContainers.forEach(container => {
    const afterWrap = container.querySelector('.ba-after-wrap');
    const handle = container.querySelector('.ba-handle');
    if (!afterWrap || !handle) return;

    let isDragging = false;

    const setPosition = (xPos) => {
      const rect = container.getBoundingClientRect();
      let offsetX = xPos - rect.left;
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;
      const percentage = (offsetX / rect.width) * 100;

      afterWrap.style.width = `${percentage}%`;
      handle.style.left = `${percentage}%`;
    };

    const onStart = (e) => {
      isDragging = true;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setPosition(clientX);
    };

    const onMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setPosition(clientX);
    };

    const onEnd = () => {
      isDragging = false;
    };

    handle.addEventListener('mousedown', onStart);
    container.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    handle.addEventListener('touchstart', onStart, { passive: true });
    container.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
  });
}

/* ==========================================================================
   4. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!questionBtn || !answer) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close sibling items for clean accordion effect
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('open')) {
          otherItem.classList.remove('open');
          const otherAns = otherItem.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
        questionBtn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   5. Interactive Lightbox Modal
   ========================================================================== */
let lightboxState = {
  images: [],
  currentIndex: 0
};

function initLightbox() {
  const modal = document.querySelector('.lightbox-modal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.lightbox-close');
  const prevBtn = modal.querySelector('.lightbox-prev');
  const nextBtn = modal.querySelector('.lightbox-next');

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  const showImage = (index) => {
    if (!lightboxState.images.length) return;
    if (index < 0) index = lightboxState.images.length - 1;
    if (index >= lightboxState.images.length) index = 0;
    lightboxState.currentIndex = index;

    const item = lightboxState.images[index];
    const imgEl = modal.querySelector('.lightbox-image');
    const capEl = modal.querySelector('.lightbox-caption');
    if (imgEl) {
      imgEl.src = item.src;
      imgEl.alt = item.caption || 'RK Decors Project Image';
    }
    if (capEl) {
      capEl.textContent = `${item.caption || ''} (${index + 1} / ${lightboxState.images.length})`;
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => showImage(lightboxState.currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showImage(lightboxState.currentIndex + 1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showImage(lightboxState.currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(lightboxState.currentIndex + 1);
  });

  window.openLightbox = (imagesList, startIndex = 0) => {
    lightboxState.images = imagesList;
    showImage(startIndex);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
}

/* ==========================================================================
   6. Project Gallery & Category Filter
   ========================================================================== */
function initProjectGallery() {
  const gridContainer = document.querySelector('.projects-masonry[data-dynamic="true"]');
  const filterBtns = document.querySelectorAll('.category-filter-bar .filter-btn');

  if (!gridContainer || typeof RK_PROJECTS === 'undefined') return;

  const renderProjects = (filter = 'all') => {
    gridContainer.innerHTML = '';

    const filtered = filter === 'all' 
      ? RK_PROJECTS 
      : RK_PROJECTS.filter(p => p.category === filter);

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
          <p style="color: var(--text-muted); font-size: 1.1rem;">No projects found in this category.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((project, idx) => {
      // Create varied span for editorial hierarchy
      const spans = ['span-7', 'span-5', 'span-4', 'span-8', 'span-6', 'span-6'];
      const spanClass = spans[idx % spans.length];

      const card = document.createElement('article');
      card.className = `project-card ${spanClass}`;
      card.innerHTML = `
        <div class="project-media-wrap">
          <img src="${project.heroImage}" alt="${project.title} - RK Decors & Designers" width="${project.imgWidth || 800}" height="${project.imgHeight || 1000}" loading="lazy" />
          <div class="project-overlay-action">
            <button type="button" class="overlay-zoom-btn js-lightbox-trigger" data-project-id="${project.id}" aria-label="View gallery for ${project.title}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
              View Images (${project.images.length})
            </button>
          </div>
        </div>
        <div class="project-info-wrap">
          <div class="project-meta-top">
            <span class="project-cat-badge">${project.categoryLabel}</span>
            <span class="project-loc-tag">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${project.location}
            </span>
          </div>
          <h3 class="project-card-title">${project.title}</h3>
          <p class="project-card-summary">${project.summary}</p>
          <div style="display: flex; gap: 1rem; align-items: center;">
            <a href="${project.detailUrl}" class="btn-link">View Project Details &rarr;</a>
          </div>
        </div>
      `;

      // Attach lightbox trigger
      const zoomBtn = card.querySelector('.js-lightbox-trigger');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', () => {
          const gallery = project.images.map(img => ({
            src: img,
            caption: `${project.title} — ${project.location}`
          }));
          window.openLightbox(gallery, 0);
        });
      }

      gridContainer.appendChild(card);
    });
  };

  // Initial render
  renderProjects('all');

  // Filter button clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter') || 'all';
      renderProjects(category);
    });
  });
}

/* ==========================================================================
   7. Contact Form & Verified WhatsApp Submission Fallback
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('rk-enquiry-form');
  if (!form) return;

  const nameInput = form.querySelector('#client_name');
  const phoneInput = form.querySelector('#client_phone');
  const emailInput = form.querySelector('#client_email');
  const serviceSelect = form.querySelector('#service_required');
  const propertySelect = form.querySelector('#property_type');
  const messageInput = form.querySelector('#project_description');
  const submitBtn = form.querySelector('#submit-btn');
  const successCard = document.querySelector('.form-success-card');

  const showError = (input, msgId, show) => {
    const errorEl = document.getElementById(msgId);
    if (!input || !errorEl) return;
    if (show) {
      input.classList.add('error');
      errorEl.classList.add('visible');
    } else {
      input.classList.remove('error');
      errorEl.classList.remove('visible');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let hasError = false;

    // Validate name
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showError(nameInput, 'error-name', true);
      hasError = true;
    } else {
      showError(nameInput, 'error-name', false);
    }

    // Validate phone (10+ digits)
    const phoneVal = phoneInput.value.replace(/[\s\-\(\)\+]/g, '');
    if (!phoneVal || phoneVal.length < 10) {
      showError(phoneInput, 'error-phone', true);
      hasError = true;
    } else {
      showError(phoneInput, 'error-phone', false);
    }

    // Validate email
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailRegex.test(emailVal)) {
      showError(emailInput, 'error-email', true);
      hasError = true;
    } else {
      showError(emailInput, 'error-email', false);
    }

    // Validate service
    if (!serviceSelect.value) {
      showError(serviceSelect, 'error-service', true);
      hasError = true;
    } else {
      showError(serviceSelect, 'error-service', false);
    }

    if (hasError) return;

    // Get selected budget
    const budgetRadio = form.querySelector('input[name="budget"]:checked');
    const budgetVal = budgetRadio ? budgetRadio.value : 'To Be Discussed';

    // Construct genuine enquiry message for WhatsApp
    const clientName = nameInput.value.trim();
    const clientPhone = phoneInput.value.trim();
    const clientEmail = emailVal;
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    const propertyType = propertySelect ? propertySelect.value : 'Residential';
    const clientMsg = messageInput.value.trim() || 'Please contact me to discuss our project requirements.';

    const messageLines = [
      `*New Design Consultation Enquiry - RK Decors & Designers*`,
      `----------------------------------------`,
      `• *Name:* ${clientName}`,
      `• *Phone:* ${clientPhone}`,
      `• *Email:* ${clientEmail}`,
      `• *Service Required:* ${serviceName}`,
      `• *Property Type:* ${propertyType}`,
      `• *Estimated Budget:* ${budgetVal}`,
      `• *Project Notes:* ${clientMsg}`,
      `----------------------------------------`,
      `Submitted via rkdecorsanddesigners.in`
    ];

    const encodedText = encodeURIComponent(messageLines.join('\n'));
    const whatsappUrl = `https://wa.me/919865871616?text=${encodedText}`;

    // Show feedback card
    if (successCard) {
      successCard.classList.add('visible');
      const waLink = successCard.querySelector('.js-open-wa');
      if (waLink) waLink.href = whatsappUrl;
    }

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  });
}

/* ==========================================================================
   8. Highlight Active Page in Nav
   ========================================================================== */
function highlightActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .dropdown-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkPath = href.split('/').pop();
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   9. Biophilic Motion: Gentle Fade-Up on Scroll & Slow Hero Parallax
   ========================================================================== */
function initBiophilicMotion() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const heroImg = document.querySelector('.hero-visual-main img');
  if (heroImg) {
    let ticking = false;
    const updateParallax = () => {
      const y = Math.min(window.scrollY * 0.08, 28);
      heroImg.style.setProperty('--hero-parallax', `${y.toFixed(1)}px`);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
    updateParallax();
  }

  const revealTargets = document.querySelectorAll(
    '.intro-grid, .service-row, .project-card, .pillar-card, .process-step, .testimonial-card, .before-after-container, .faq-wrap, .contact-info-card'
  );
  if (!revealTargets.length || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-reveal-ready');
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  revealTargets.forEach(el => observer.observe(el));
}
