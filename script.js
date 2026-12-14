document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.defaults({ fastScrollEnd: true });

  const dropdown = document.querySelector('.dropdown');
  const dropdownTrigger = document.querySelector('.dropdown-trigger');
  const dropdownMenu = document.querySelector('.dropdown-menu');
  const dropdownItems = dropdownMenu ? dropdownMenu.querySelectorAll('li') : [];
  const dropdownLinks = dropdownMenu ? dropdownMenu.querySelectorAll('a') : [];
  const navItemsAll = document.querySelectorAll('.nav-links .nav-link, .nav-links .dropdown-trigger');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const vrBtn = document.querySelector('.desktop-cta');
  const scrollBtn = document.querySelector('.scroll-circle-btn');
  const storyBtn = document.querySelector('.story-btn');
  const storyArrow = document.querySelector('.story-arrow');

  const currentFile = window.location.pathname.split('/').pop().toLowerCase();
  let matchedItem = null;

  navItemsAll.forEach((el) => {
    const href = (el.getAttribute('href') || '').toLowerCase();
    if (
      (currentFile === '' || currentFile === 'index.html') &&
      (href === 'index.html' || href === '#home' || el.dataset.page === 'home')
    ) {
      matchedItem = el;
    } else if (currentFile && href === currentFile) {
      matchedItem = el;
    } else if (currentFile.includes('animal') && el.dataset.page === 'animals') {
      matchedItem = el;
    }
  });

  if (matchedItem) {
    navItemsAll.forEach((el) => el.classList.remove('active'));
    matchedItem.classList.add('active');
  }

  const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  introTl
    .from('.hero-image', { scale: 1.06, duration: 1.15 })
    .from('.v-line', { scaleY: 0, duration: 0.8 }, '-=0.9')
    .from('.h-line', { scaleX: 0, duration: 0.8 }, '-=0.75')
    .from('.dot', { scale: 0, opacity: 0, duration: 0.3, stagger: 0.12 }, '-=0.35')
    .from('.navbar', { y: -32, opacity: 0, duration: 0.65 }, '-=0.7')
    .from('.brand-logo', { x: -12, opacity: 0, duration: 0.4 }, '-=0.4')
    .from('.nav-anim', { y: -8, opacity: 0, duration: 0.35, stagger: 0.05 }, '-=0.3')
    .from('.desktop-cta', { scale: 0.92, opacity: 0, duration: 0.35 }, '-=0.25')
    .from('.line-inner', { yPercent: 110, duration: 0.75, stagger: 0.12 }, '-=0.5')
    .from('.hero-subtitle', { y: 14, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.scroll-circle-btn', { scale: 0.7, opacity: 0, duration: 0.5 }, '-=0.35');

  const spinTween = gsap.to('.rotating-text', {
    rotation: 360,
    duration: 16,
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
      gsap.to(spinTween, { timeScale: 2.2, duration: 0.35 });
    });

    scrollBtn.addEventListener('mouseleave', () => {
      gsap.to(spinTween, { timeScale: 1, duration: 0.35 });
    });

    scrollBtn.addEventListener('click', () => {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: '#archive', offsetY: 0 },
        ease: 'power3.inOut'
      });
    });
  }

  gsap.to('.hero-image', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  if (dropdown && dropdownTrigger && dropdownMenu) {
    const dropdownTl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' },
      onStart: () => gsap.set(dropdownMenu, { visibility: 'visible', pointerEvents: 'auto' }),
      onReverseComplete: () => gsap.set(dropdownMenu, { visibility: 'hidden', pointerEvents: 'none' })
    });

    dropdownTl
      .fromTo(dropdownMenu, { opacity: 0, y: 12, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.25 })
      .fromTo(dropdownItems, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.2, stagger: 0.02 }, '-=0.14');

    let isDropdownOpen = false;

    const openDropdown = () => {
      if (!isDropdownOpen) {
        isDropdownOpen = true;
        dropdown.classList.add('open');
        dropdownTrigger.setAttribute('aria-expanded', 'true');
        dropdownTl.timeScale(1).play();
      }
    };

    const closeDropdown = () => {
      if (isDropdownOpen) {
        isDropdownOpen = false;
        dropdown.classList.remove('open');
        dropdownTrigger.setAttribute('aria-expanded', 'false');
        dropdownTl.timeScale(1.4).reverse();
      }
    };

    dropdown.addEventListener('mouseenter', () => {
      if (window.innerWidth > 860) openDropdown();
    });

    dropdown.addEventListener('mouseleave', () => {
      if (window.innerWidth > 860) closeDropdown();
    });

    dropdownTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      isDropdownOpen ? closeDropdown() : openDropdown();
    });

    navItemsAll.forEach((link) => {
      link.addEventListener('click', () => {
        if (link.classList.contains('dropdown-trigger')) return;
        navItemsAll.forEach((item) => item.classList.remove('active'));
        dropdownLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
        closeDropdown();
      });
    });

    dropdownLinks.forEach((item) => {
      item.addEventListener('click', () => {
        navItemsAll.forEach((link) => link.classList.remove('active'));
        dropdownLinks.forEach((link) => link.classList.remove('active'));
        item.classList.add('active');
        dropdownTrigger.classList.add('active');
        closeDropdown();
      });
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) closeDropdown();
    });

    document.addEventListener('focusin', (e) => {
      if (!dropdown.contains(e.target)) closeDropdown();
    });
  }

  if (vrBtn) {
    const setVrX = gsap.quickSetter(vrBtn, 'x', 'px');
    const setVrY = gsap.quickSetter(vrBtn, 'y', 'px');

    vrBtn.addEventListener('mousemove', (e) => {
      const rect = vrBtn.getBoundingClientRect();
      setVrX((e.clientX - rect.left - rect.width / 2) * 0.14);
      setVrY((e.clientY - rect.top - rect.height / 2) * 0.18);
    });

    vrBtn.addEventListener('mouseleave', () => {
      gsap.to(vrBtn, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
    });
  }

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = navLinks.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
      if (isExpanded) {
        gsap.fromTo(navLinks, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
      }
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const archiveTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.archive-section',
      start: 'top 82%',
      once: true
    }
  });

  archiveTl
    .from('.archive-top .archive-anim', { y: 22, opacity: 0, duration: 0.6, stagger: 0.12 })
    .from('.heading-inner', { yPercent: 110, duration: 0.75, stagger: 0.12 }, '-=0.4')
    .from('.archive-content .archive-anim', { y: 18, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.45')
    .from('.img-frame', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, '-=0.7')
    .from('.archive-img', { scale: 1.12, duration: 1.0, ease: 'power2.out' }, '<')
    .from('.media-caption', { y: 12, opacity: 0, duration: 0.45 }, '-=0.35');

  if (storyBtn && storyArrow) {
    storyBtn.addEventListener('mouseenter', () => {
      gsap.to(storyArrow, { x: 6, duration: 0.25, ease: 'power2.out' });
    });

    storyBtn.addEventListener('mouseleave', () => {
      gsap.to(storyArrow, { x: 0, duration: 0.25, ease: 'power2.out' });
    });
  }

  const numbersTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.numbers-section',
      start: 'top 82%',
      once: true
    }
  });

  numbersTl
    .from('.numbers-anim', { y: 20, opacity: 0, duration: 0.6, stagger: 0.12 })
    .from('.number-card', { y: 22, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.35');

  document.querySelectorAll('.stat-num').forEach((numEl) => {
    const target = parseInt(numEl.dataset.target, 10);
    const suffix = numEl.dataset.suffix || '';
    const noComma = numEl.dataset.noComma === 'true';

    ScrollTrigger.create({
      trigger: '.numbers-grid',
      start: 'top 84%',
      once: true,
      onEnter: () => {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            const current = Math.round(counter.val);
            numEl.textContent = (noComma ? current.toString() : current.toLocaleString()) + suffix;
          }
        });
      }
    });
  });

  const residentsData = [
    { name: 'Plains Zebra', tag: '02 — EAST SAVANNAH', img: 'img/Rectangle 13.jpeg' },
    { name: 'Reticulated Giraffe', tag: '03 — ACACIA GROVE', img: 'img/Rectangle 11.jpeg' },
    { name: 'African Lion', tag: '01 — SAVANNAH PLAINS', img: 'img/Rectangle 10.jpeg' },
    { name: 'African Elephant', tag: '04 — RIVER BASIN', img: 'img/Rectangle 12.jpeg' },
    { name: 'Greater Flamingo', tag: '05 — NILE WETLANDS', img: 'img/Rectangle 14.jpeg' }
  ];

  let dockOrder = [0, 1, 2, 3, 4];
  let isDockAnimating = false;

  const dockContainer = document.getElementById('residentsDock');
  const dockItems = document.querySelectorAll('.dock-item');
  const sideDockBtns = document.querySelectorAll('button.dock-item');
  const resMainFrame = document.getElementById('resMainFrame');
  const resMainImg = document.getElementById('resMainImg');
  const resMainTag = document.getElementById('resMainTag');
  const resMainName = document.getElementById('resMainName');
  const resMeta = document.getElementById('resMeta');

  const residentsTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.residents-section',
      start: 'top 82%',
      once: true
    }
  });

  residentsTl
    .from('.residents-header .res-anim', { y: 18, opacity: 0, duration: 0.55, stagger: 0.1 })
    .from('.res-line-inner', { yPercent: 110, duration: 0.75, stagger: 0.12 }, '-=0.4')
    .from('#resMainFrame', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.85, ease: 'power3.inOut' }, '-=0.55')
    .from('#resMainImg', { scale: 1.12, duration: 0.95, ease: 'power2.out' }, '<')
    .from('button.dock-item', { y: 26, opacity: 0, duration: 0.6, stagger: { amount: 0.2, from: 'center' } }, '-=0.6')
    .from('#resMeta', { y: 12, opacity: 0, duration: 0.45 }, '-=0.35')
    .from('.tree-left', { x: -30, opacity: 0, duration: 0.8 }, '-=0.65')
    .from('.tree-right', { x: 30, opacity: 0, duration: 0.8 }, '<');

  gsap.to('.tree-left', { rotation: 2, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.to('.tree-right', { rotation: -2, duration: 4.0, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  if (dockContainer && dockItems.length) {
    const itemControllers = Array.from(dockItems).map((item) => ({
      el: item,
      isCenter: item.classList.contains('is-center'),
      setY: gsap.quickSetter(item, 'y', 'px'),
      setScale: gsap.quickSetter(item, 'scale')
    }));

    dockContainer.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1023 || isDockAnimating) return;

      itemControllers.forEach((ctrl) => {
        const rect = ctrl.el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const distance = Math.abs(e.clientX - centerX);
        const proximity = Math.max(0, 1 - distance / 300);
        const wave = proximity * proximity;

        if (ctrl.isCenter) {
          ctrl.setY(-6 * wave);
          ctrl.setScale(1 + 0.02 * wave);
        } else {
          ctrl.setY(-14 * wave);
          ctrl.setScale(1 + 0.06 * wave);
        }
      });
    });

    dockContainer.addEventListener('mouseleave', () => {
      gsap.to(dockItems, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
    });
  }

  sideDockBtns.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      dockItems.forEach((other) => {
        if (other !== btn) other.style.opacity = '0.72';
      });
      btn.style.opacity = '1';
    });

    btn.addEventListener('mouseleave', () => {
      dockItems.forEach((other) => {
        other.style.opacity = '1';
      });
    });
  });

  if (resMainFrame && resMainImg) {
    const setFrameRotY = gsap.quickSetter(resMainFrame, 'rotateY', 'deg');
    const setFrameRotX = gsap.quickSetter(resMainFrame, 'rotateX', 'deg');
    const setImgX = gsap.quickSetter(resMainImg, 'x', 'px');
    const setImgY = gsap.quickSetter(resMainImg, 'y', 'px');

    resMainFrame.addEventListener('mousemove', (e) => {
      const rect = resMainFrame.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setFrameRotY(relX * 8);
      setFrameRotX(-relY * 8);
      setImgX(relX * -8);
      setImgY(relY * -8);
    });

    resMainFrame.addEventListener('mouseleave', () => {
      gsap.to(resMainFrame, { rotateY: 0, rotateX: 0, duration: 0.35, ease: 'power2.out' });
      gsap.to(resMainImg, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
    });
  }

  function syncAllSlots(direction = 1) {
    if (isDockAnimating) return;
    isDockAnimating = true;

    const centerData = residentsData[dockOrder[2]];

    sideDockBtns.forEach((btn) => {
      const slot = parseInt(btn.dataset.slot, 10);
      const data = residentsData[dockOrder[slot]];
      const imgEl = btn.querySelector('img');
      const labelEl = btn.querySelector('.dock-hover-name');

      imgEl.src = data.img;
      imgEl.alt = data.name;
      btn.setAttribute('aria-label', data.name);
      if (labelEl) labelEl.textContent = data.name;
    });

    gsap.to([resMainImg, resMeta], {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        resMainImg.src = centerData.img;
        resMainImg.alt = centerData.name;
        resMainTag.textContent = centerData.tag;
        resMainName.textContent = centerData.name;

        gsap.fromTo(
          resMainImg,
          { opacity: 0, x: direction * 14, y: 0 },
          { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
        );
        gsap.fromTo(
          resMeta,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => { isDockAnimating = false; }
          }
        );
      }
    });
  }

  sideDockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const clickedSlot = parseInt(btn.dataset.slot, 10);
      const selectedIdx = dockOrder[clickedSlot];
      const currentCenterIdx = dockOrder[2];
      if (selectedIdx === currentCenterIdx || isDockAnimating) return;

      dockOrder[2] = selectedIdx;
      dockOrder[clickedSlot] = currentCenterIdx;
      syncAllSlots(clickedSlot > 2 ? 1 : -1);
    });
  });

  if (dockContainer) {
    let dragStartX = 0;
    let dragging = false;

    dockContainer.addEventListener('pointerdown', (e) => {
      dragStartX = e.clientX;
      dragging = true;
    });

    dockContainer.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      const deltaX = e.clientX - dragStartX;
      if (Math.abs(deltaX) > 45 && !isDockAnimating) {
        if (deltaX < 0) {
          dockOrder.push(dockOrder.shift());
          syncAllSlots(1);
        } else {
          dockOrder.unshift(dockOrder.pop());
          syncAllSlots(-1);
        }
      }
    });
  }

  gsap.from('.hed-line-inner', {
    yPercent: 110,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.habitats-editorial-section',
      start: 'top 82%',
      once: true
    }
  });

  const edBanner = document.querySelector('.habitats-ed-banner');
  const edVideo = document.getElementById('habitatBannerVideo') || (edBanner ? edBanner.querySelector('video') : null);
  const edLabel = document.querySelector('.habitats-ed-label');

  if (edBanner && edVideo) {
    let isVideoLoaded = false;

    const loadAndPlayVideo = () => {
      if (!isVideoLoaded && edVideo.dataset.src) {
        edVideo.src = edVideo.dataset.src;
        edVideo.load();
        isVideoLoaded = true;
      }
      edVideo.play().catch(() => {});
    };

    const pauseVideo = () => {
      if (isVideoLoaded && !edVideo.paused) {
        edVideo.pause();
      }
    };

    ScrollTrigger.create({
      trigger: edBanner,
      start: 'top bottom+=150',
      end: 'bottom top-=150',
      onEnter: loadAndPlayVideo,
      onEnterBack: loadAndPlayVideo,
      onLeave: pauseVideo,
      onLeaveBack: pauseVideo
    });

    const setVidY = gsap.quickSetter(edVideo, 'yPercent', '%');

    gsap.to(edVideo, {
      yPercent: 4,
      ease: 'none',
      scrollTrigger: {
        trigger: edBanner,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    edBanner.addEventListener('mousemove', (e) => {
      const rect = edBanner.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setVidY(relY * -5);
    });

    edBanner.addEventListener('mouseleave', () => {
      gsap.to(edVideo, { yPercent: 0, duration: 0.3, ease: 'power2.out' });
    });
  }

  if (edLabel) {
    gsap.from(edLabel, {
      y: 12,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.habitats-ed-block',
        start: 'top 88%',
        once: true
      }
    });
  }

  document.querySelectorAll('.habitats-num-item').forEach((row) => {
    const preview = row.querySelector('.habitats-num-preview');
    if (!preview) return;
    const setPreviewY = gsap.quickSetter(preview, 'yPercent', '%');

    row.addEventListener('mousemove', (e) => {
      const rect = row.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setPreviewY(-50 + relY * 14);
    });

    row.addEventListener('mouseleave', () => {
      gsap.to(preview, { yPercent: -50, duration: 0.25, ease: 'power2.out' });
    });
  });

  gsap.from('.fn-collage-card', {
    y: 24,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.fn-spread',
      start: 'top 85%',
      once: true
    }
  });

  gsap.to('.fn-w1', {
    x: -22,
    y: -6,
    rotation: -4,
    ease: 'none',
    scrollTrigger: {
      trigger: '.fn-spread',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.to('.fn-w2', {
    x: 22,
    y: 8,
    rotation: 4,
    ease: 'none',
    scrollTrigger: {
      trigger: '.fn-spread',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  gsap.from('.habitats-three-grid .h-grid-card', {
    y: 26,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.habitats-three-grid',
      start: 'top 85%',
      once: true
    }
  });

  document.querySelectorAll('.habitats-three-grid .h-grid-card').forEach((card, idx) => {
    const frame = card.querySelector('.h-grid-img');
    const img = frame ? frame.querySelector('img') : null;
    if (!frame || !img) return;

    const setFrameRotY = gsap.quickSetter(frame, 'rotateY', 'deg');
    const setFrameRotX = gsap.quickSetter(frame, 'rotateX', 'deg');
    const setFrameY = gsap.quickSetter(frame, 'y', 'px');
    const setImgScale = gsap.quickSetter(img, 'scale');
    const setImgX = gsap.quickSetter(img, 'x', 'px');

    gsap.fromTo(
      img,
      { yPercent: idx % 2 === 0 ? -5 : 5 },
      {
        yPercent: idx % 2 === 0 ? 5 : -5,
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    card.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      setFrameRotY(relX * 8);
      setFrameRotX(-relY * 8);
      setFrameY(-5);
      setImgScale(1.07);
      setImgX(relX * -10);
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(frame, { rotateY: 0, rotateX: 0, y: 0, duration: 0.35, ease: 'power2.out' });
      gsap.to(img, { scale: 1, x: 0, duration: 0.35, ease: 'power2.out' });
    });
  });

  const conservationTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.conservation-section',
      start: 'top 82%',
      once: true
    }
  });

  conservationTl
    .from('.conservation-img', { scale: 1.08, duration: 0.9, ease: 'power2.out' })
    .from('.conservation-eyebrow', { y: 14, opacity: 0, duration: 0.5 }, '-=0.65')
    .from('.c-line-inner', { yPercent: 110, duration: 0.7, stagger: 0.12 }, '-=0.45')
    .from('.conservation-desc', { y: 14, opacity: 0, duration: 0.5 }, '-=0.35')
    .from('.conservation-link', { y: 12, opacity: 0, duration: 0.45 }, '-=0.3');

  const footerWrap = document.querySelector('.site-footer .ft-wrap');

  if (footerWrap) {
    gsap.fromTo(
      footerWrap,
      { yPercent: 12 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.conservation-section',
          start: 'bottom bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  }

  const footerTl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: {
      trigger: '.site-footer',
      start: 'top 90%',
      once: true
    }
  });

  footerTl
    .from('.ft-top', { y: 14, opacity: 0, duration: 0.45 })
    .from('.ft-line-inner', { yPercent: 110, duration: 0.7, stagger: 0.1 }, '-=0.25')
    .from('.ft-visit-box', { y: 14, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.ft-col', { y: 16, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.3')
    .from('.ft-wordmark', { yPercent: 22, opacity: 0, duration: 0.7 }, '-=0.25');
});