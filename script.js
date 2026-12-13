document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const dropdown = document.querySelector('.dropdown');
  const dropdownTrigger = document.querySelector('.dropdown-trigger');
  const dropdownMenu = document.querySelector('.dropdown-menu');
  const dropdownItems = dropdownMenu.querySelectorAll('li');
  const dropdownLinks = dropdownMenu.querySelectorAll('a');
  const navLinksAll = document.querySelectorAll('.nav-link');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const vrBtn = document.querySelector('.desktop-cta');
  const scrollBtn = document.querySelector('.scroll-circle-btn');
  const storyBtn = document.querySelector('.story-btn');
  const storyArrow = document.querySelector('.story-arrow');

  // 1. Hero & Navbar Intro
  const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  introTl
    .from('.hero-image', { scale: 1.08, duration: 1.3 })
    .from('.v-line', { scaleY: 0, duration: 0.9 }, '-=1.0')
    .from('.h-line', { scaleX: 0, duration: 0.9 }, '-=0.85')
    .from('.dot', { scale: 0, opacity: 0, duration: 0.35, stagger: 0.15 }, '-=0.4')
    .from('.navbar', { y: -40, opacity: 0, duration: 0.75 }, '-=0.8')
    .from('.brand-logo', { x: -14, opacity: 0, duration: 0.45 }, '-=0.45')
    .from('.nav-anim', { y: -10, opacity: 0, duration: 0.4, stagger: 0.06 }, '-=0.35')
    .from('.desktop-cta', { scale: 0.9, opacity: 0, duration: 0.4 }, '-=0.3')
    .from('.line-inner', { yPercent: 110, duration: 0.85, stagger: 0.14 }, '-=0.55')
    .from('.hero-subtitle', { y: 16, opacity: 0, duration: 0.55 }, '-=0.45')
    .from('.scroll-circle-btn', { scale: 0.6, opacity: 0, duration: 0.6 }, '-=0.4');

  // 2. Scroll Circle Rotation & Click
  const spinTween = gsap.to('.rotating-text', {
    rotation: 360,
    duration: 14,
    repeat: -1,
    ease: 'none',
    transformOrigin: '50% 50%'
  });

  gsap.to('.scroll-arrow', {
    y: 4,
    duration: 0.9,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

  if (scrollBtn) {
    scrollBtn.addEventListener('mouseenter', () => {
      gsap.to(spinTween, { timeScale: 2.5, duration: 0.4 });
    });

    scrollBtn.addEventListener('mouseleave', () => {
      gsap.to(spinTween, { timeScale: 1, duration: 0.4 });
    });

    scrollBtn.addEventListener('click', () => {
      gsap.to(window, {
        duration: 1.1,
        scrollTo: { y: '#archive', offsetY: 0 },
        ease: 'power3.inOut'
      });
    });
  }

  // Hero Image Parallax
  gsap.to('.hero-image', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  // 3. Navbar Dropdown & Interactions
  const dropdownTl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out' },
    onStart: () => gsap.set(dropdownMenu, { visibility: 'visible', pointerEvents: 'auto' }),
    onReverseComplete: () => gsap.set(dropdownMenu, { visibility: 'hidden', pointerEvents: 'none' })
  });

  dropdownTl
    .fromTo(dropdownMenu, { opacity: 0, y: 14, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.28 })
    .fromTo(dropdownItems, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.22, stagger: 0.025 }, '-=0.16');

  let isDropdownOpen = false;

  function openDropdown() {
    if (!isDropdownOpen) {
      isDropdownOpen = true;
      dropdown.classList.add('open');
      dropdownTrigger.setAttribute('aria-expanded', 'true');
      dropdownTl.timeScale(1).play();
    }
  }

  function closeDropdown() {
    if (isDropdownOpen) {
      isDropdownOpen = false;
      dropdown.classList.remove('open');
      dropdownTrigger.setAttribute('aria-expanded', 'false');
      dropdownTl.timeScale(1.4).reverse();
    }
  }

  dropdown.addEventListener('mouseenter', () => {
    if (window.innerWidth > 767) openDropdown();
  });

  dropdown.addEventListener('mouseleave', () => {
    if (window.innerWidth > 767) closeDropdown();
  });

  dropdownTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    isDropdownOpen ? closeDropdown() : openDropdown();
  });

  navLinksAll.forEach((link) => {
    link.addEventListener('click', () => {
      navLinksAll.forEach((item) => item.classList.remove('active'));
      dropdownTrigger.classList.remove('active');
      dropdownLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      closeDropdown();
    });
  });

  dropdownLinks.forEach((item) => {
    item.addEventListener('click', () => {
      navLinksAll.forEach((link) => link.classList.remove('active'));
      dropdownLinks.forEach((link) => link.classList.remove('active'));
      item.classList.add('active');
      dropdownTrigger.classList.add('active');
      closeDropdown();
    });
  });

  if (vrBtn) {
    vrBtn.addEventListener('mousemove', (e) => {
      const rect = vrBtn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
      gsap.to(vrBtn, { x, y, duration: 0.25, ease: 'power2.out' });
    });

    vrBtn.addEventListener('mouseleave', () => {
      gsap.to(vrBtn, { x: 0, y: 0, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
    });
  }

  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = navLinks.classList.toggle('active');
    mobileToggle.setAttribute('aria-expanded', isExpanded);
    if (isExpanded) {
      gsap.fromTo(navLinks, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) closeDropdown();
    if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
      navLinks.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('focusin', (e) => {
    if (!dropdown.contains(e.target)) closeDropdown();
  });

  // 4. Section 2: A Living Archive
  const archiveTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.archive-section',
      start: 'top 78%',
      once: true
    }
  });

  archiveTl
    .from('.archive-top .archive-anim', {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.12
    })
    .from('.heading-inner', {
      yPercent: 110,
      duration: 0.85,
      stagger: 0.14
    }, '-=0.45')
    .from('.archive-content .archive-anim', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12
    }, '-=0.5')
    .from('.img-frame', {
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: 1.05,
      ease: 'power4.inOut'
    }, '-=0.8')
    .from('.archive-img', {
      scale: 1.2,
      duration: 1.2,
      ease: 'power3.out'
    }, '<')
    .from('.media-caption', {
      y: 12,
      opacity: 0,
      duration: 0.5
    }, '-=0.35');


  gsap.to('.archive-img', {
    yPercent: -10,
    ease: 'none',
    scrollTrigger: {
      trigger: '.archive-media',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // Story Button Arrow Hover
  if (storyBtn && storyArrow) {
    storyBtn.addEventListener('mouseenter', () => {
      gsap.to(storyArrow, { x: 6, duration: 0.3, ease: 'power2.out' });
    });

    storyBtn.addEventListener('mouseleave', () => {
      gsap.to(storyArrow, { x: 0, duration: 0.35, ease: 'power2.out' });
    });
  }
});