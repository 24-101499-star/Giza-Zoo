document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  ScrollTrigger.defaults({ fastScrollEnd: true });
  const DESKTOP = '(min-width: 1024px)';
  const COMPACT = '(max-width: 1023px)';

  const mm = gsap.matchMedia();
  const compactQuery = window.matchMedia(COMPACT);
  const isCompact = () => compactQuery.matches;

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
    } else if (
      (currentFile.includes('animal') || document.getElementById('lh-sec')) &&
      el.dataset.page === 'animals'
    ) {
      matchedItem = el;
    }
  });

  if (matchedItem) {
    navItemsAll.forEach((el) => el.classList.remove('active'));
    matchedItem.classList.add('active');
  }

  let isDropdownOpen = false;
  let isDrawerOpen = false;
  let desktopDropdownTl = null;

  const setDropdownState = (open) => {
    if (!dropdown || !dropdownTrigger) return;
    isDropdownOpen = open;
    dropdown.classList.toggle('open', open);
    dropdownTrigger.setAttribute('aria-expanded', String(open));
  };

  const openDropdown = () => {
    if (!dropdown || isDropdownOpen) return;
    setDropdownState(true);
    if (!isCompact() && desktopDropdownTl) desktopDropdownTl.timeScale(1).play();
  };

  const closeDropdown = () => {
    if (!dropdown || !isDropdownOpen) return;
    setDropdownState(false);
    if (!isCompact() && desktopDropdownTl) desktopDropdownTl.timeScale(1.4).reverse();
  };

  const closeDrawer = () => {
    if (!navLinks || !mobileToggle || !isDrawerOpen) return;
    isDrawerOpen = false;
    navLinks.classList.remove('active');
    mobileToggle.classList.remove('is-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    closeDropdown();
  };

  const openDrawer = () => {
    if (!navLinks || !mobileToggle || isDrawerOpen) return;
    isDrawerOpen = true;
    navLinks.classList.add('active');
    mobileToggle.classList.add('is-open');
    mobileToggle.setAttribute('aria-expanded', 'true');
  };

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      isDrawerOpen ? closeDrawer() : openDrawer();
    });

    navLinks.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (link && isCompact()) closeDrawer();
    });

    document.addEventListener('click', (e) => {
      if (!isDrawerOpen) return;
      if (!navLinks.contains(e.target) && !mobileToggle.contains(e.target)) closeDrawer();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (isDropdownOpen) {
        closeDropdown();
        if (dropdownTrigger) dropdownTrigger.focus();
        return;
      }
      if (isDrawerOpen) {
        closeDrawer();
        mobileToggle.focus();
      }
    });
  }

  if (dropdown && dropdownTrigger && dropdownMenu) {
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

    dropdown.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      openDropdown();
      const items = Array.from(dropdownLinks);
      if (!items.length) return;
      const current = items.indexOf(document.activeElement);
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = current === -1
        ? (step === 1 ? 0 : items.length - 1)
        : (current + step + items.length) % items.length;
      items[next].focus();
    });

    document.addEventListener('click', (e) => {
      if (!isCompact() && !dropdown.contains(e.target)) closeDropdown();
    });

    document.addEventListener('focusin', (e) => {
      if (!isCompact() && !dropdown.contains(e.target)) closeDropdown();
    });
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
    scrollBtn.addEventListener('click', () => {
      const jumpTo = document.querySelector('#archive') || document.querySelector('.contact-editorial-section') || document.querySelector('.hero + section') || document.querySelector('main');
      if (!jumpTo) return;
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: jumpTo, offsetY: 0 },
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
    .from('.archive-section .heading-inner', { yPercent: 110, duration: 0.75, stagger: 0.12 }, '-=0.4')
    .from('.archive-content .archive-anim', { y: 18, opacity: 0, duration: 0.55, stagger: 0.1 }, '-=0.45')
    .from('.img-frame', { clipPath: 'inset(100% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, '-=0.7')
    .from('.archive-img', { scale: 1.12, duration: 1.0, ease: 'power2.out' }, '<')
    .from('.media-caption', { y: 12, opacity: 0, duration: 0.45 }, '-=0.35');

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
    .from('.numbers-panel', { y: 26, opacity: 0, duration: 0.7 }, '-=0.3')
    .from('.np-head', { y: 14, opacity: 0, duration: 0.5 }, '-=0.45')
    .from('.np-intro', { y: 16, opacity: 0, duration: 0.5 }, '-=0.35')
    .from('.np-row', { y: 20, opacity: 0, duration: 0.55, stagger: 0.09 }, '-=0.35')
    .from('.np-foot', { y: 12, opacity: 0, duration: 0.45 }, '-=0.25');

  document.querySelectorAll('.stat-num').forEach((numEl) => {
    const target = parseInt(numEl.dataset.target, 10);
    const suffix = numEl.dataset.suffix || '';
    const noComma = numEl.dataset.noComma === 'true';

    numEl.textContent = noComma ? '0' : '0' + suffix;

    ScrollTrigger.create({
      trigger: '.numbers-panel',
      start: 'top 84%',
      once: true,
      onEnter: () => {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            const current = Math.round(counter.val);
            numEl.textContent = (noComma ? current.toString() : current.toLocaleString()) + suffix;
          }
        });
      }
    });
  });

  const statementEl = document.getElementById('numbersStatement');

  if (statementEl) {
    const frag = document.createDocumentFragment();

    Array.from(statementEl.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/\s+/).forEach((word) => {
          if (!word) return;
          const span = document.createElement('span');
          span.className = 'ns-w';
          span.textContent = word;
          frag.appendChild(span);
          frag.appendChild(document.createTextNode(' '));
        });
      } else {
        frag.appendChild(node);
        frag.appendChild(document.createTextNode(' '));
      }
    });

    statementEl.innerHTML = '';
    statementEl.appendChild(frag);

    const plainWords = statementEl.querySelectorAll('.ns-w');
    const growWord = statementEl.querySelector('.ns-grow');
    const growLine = statementEl.querySelector('.ns-grow-line');

    if (plainWords.length) {
      gsap.fromTo(
        plainWords,
        { color: 'rgba(42, 40, 37, 0.2)' },
        {
          color: '#2A2825',
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: {
            trigger: statementEl,
            start: 'top 82%',
            end: 'bottom 58%',
            scrub: 0.6
          }
        }
      );
    }

    if (growWord) {
      gsap.fromTo(
        growWord,
        { color: 'rgba(34, 48, 35, 0.2)', scale: 0.9, y: '0.06em' },
        {
          color: '#223023',
          scale: 1,
          y: '0em',
          ease: 'power2.out',
          transformOrigin: 'left bottom',
          scrollTrigger: {
            trigger: statementEl,
            start: 'top 70%',
            end: 'bottom 62%',
            scrub: 0.6
          }
        }
      );
    }

    if (growLine) {
      gsap.fromTo(
        growLine,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statementEl,
            start: 'top 66%',
            end: 'bottom 60%',
            scrub: 0.6
          }
        }
      );
    }
  }

  const dockHost = document.getElementById('residentsDock');
  let dockFromDom = null;

  if (dockHost && dockHost.dataset.residents) {
    try {
      const parsed = JSON.parse(dockHost.dataset.residents);
      if (Array.isArray(parsed) && parsed.length) dockFromDom = parsed;
    } catch (err) {
      dockFromDom = null;
    }
  }

  const residentsData = dockFromDom || (document.getElementById('lh-sec')
    ? [
        { name: 'Lioness', tag: '02 — PRIDE FEMALE', img: 'img/lion-lioness.jpg' },
        { name: 'Young Male', tag: '03 — SUB-ADULT', img: 'img/lion-male-stride.jpg' },
        { name: 'Adult Male', tag: '01 — PRIDE MALE', img: 'img/lion-portrait-bw.webp' },
        { name: 'Cubs', tag: '04 — FIRST YEAR', img: 'img/lion-cubs-trio.jpg' },
        { name: 'The Whole Pride', tag: '05 — AT DUSK', img: 'img/lion-pride-sunset.jpg' }
      ]
    : [
        { name: 'Plains Zebra', tag: '02 — EAST SAVANNAH', img: 'assets/animals/zebra/photos/zebra-1.webp' },
        { name: 'Reticulated Giraffe', tag: '03 — ACACIA GROVE', img: 'assets/animals/giraffe/photos/giraffe-1.webp' },
        { name: 'African Lion', tag: '01 — SAVANNAH PLAINS', img: 'img/lion-portrait-bw.webp' },
        { name: 'African Elephant', tag: '04 — RIVER BASIN', img: 'assets/animals/elephant/photos/elephant-1.webp' },
        { name: 'Greater Flamingo', tag: '05 — NILE WETLANDS', img: 'assets/animals/flamingo/photos/flamingo-1.webp' }
      ]);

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
      if (data.href) btn.dataset.href = data.href;
    });

    gsap.to([resMainImg, resMeta], {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        resMainImg.src = centerData.img;
        resMainImg.alt = centerData.name;
        if (centerData.href && resMainFrame) resMainFrame.dataset.href = centerData.href;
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
    let startX = 0;
    let startY = 0;
    let tracking = false;

    dockContainer.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
      startY = e.clientY;
      tracking = true;
    });

    dockContainer.addEventListener('pointercancel', () => { tracking = false; });

    dockContainer.addEventListener('pointerup', (e) => {
      if (!tracking) return;
      tracking = false;
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;
      if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;
      if (isDockAnimating) return;

      if (deltaX < 0) {
        dockOrder.push(dockOrder.shift());
        syncAllSlots(1);
      } else {
        dockOrder.unshift(dockOrder.pop());
        syncAllSlots(-1);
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

  const edPlayBtn = document.getElementById('edVideoPlay');

  const edSetLoading = (on) => {
    if (edBanner) edBanner.classList.toggle('is-video-loading', !!on);
  };

  if (edBanner && edVideo) {
    ['loadstart', 'waiting', 'stalled'].forEach((evt) => {
      edVideo.addEventListener(evt, () => {
        if (edVideo.readyState < 3) edSetLoading(true);
      });
    });

    ['playing', 'canplay', 'canplaythrough', 'suspend'].forEach((evt) => {
      edVideo.addEventListener(evt, () => edSetLoading(false));
    });

    edVideo.addEventListener('error', () => {
      edSetLoading(false);
      edBanner.classList.remove('is-loaded');
    });

    edVideo.addEventListener('ended', () => edSetLoading(false));
  }

  if (edBanner && edVideo && edPlayBtn) {
    let edLoaded = false;

    const startEdVideo = () => {
      if (!edLoaded && edVideo.dataset.src) {
        edSetLoading(true);
        edVideo.src = edVideo.dataset.src;
        edVideo.load();
        edLoaded = true;
      }

      edVideo.setAttribute('controls', '');
      edBanner.classList.add('is-loaded');

      edVideo.play().catch(() => {
        edVideo.muted = true;
        edVideo.play().catch(() => {
          edSetLoading(false);
          edBanner.classList.remove('is-loaded');
        });
      });
    };

    edPlayBtn.addEventListener('click', startEdVideo);

    edVideo.addEventListener('ended', () => {
      edVideo.removeAttribute('controls');
      edBanner.classList.remove('is-loaded');
      edVideo.load();
    });
  } else if (edBanner && edVideo) {
    let isVideoLoaded = false;

    const loadAndPlayVideo = () => {
      if (!isVideoLoaded && edVideo.dataset.src) {
        edSetLoading(true);
        edVideo.src = edVideo.dataset.src;
        edVideo.load();
        isVideoLoaded = true;
      }
      edVideo.play().catch(() => {});
    };

    const pauseVideo = () => {
      if (isVideoLoaded && !edVideo.paused) edVideo.pause();
      edSetLoading(false);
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

  mm.add(DESKTOP, () => {
    if (!dropdown || !dropdownTrigger || !dropdownMenu) return;

    desktopDropdownTl = gsap.timeline({
      paused: true,
      defaults: { ease: 'power3.out' },
      onStart: () => gsap.set(dropdownMenu, { visibility: 'visible', pointerEvents: 'auto' }),
      onReverseComplete: () => gsap.set(dropdownMenu, { visibility: 'hidden', pointerEvents: 'none' })
    });

    desktopDropdownTl
      .fromTo(dropdownMenu, { opacity: 0, y: 12, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.25 })
      .fromTo(dropdownItems, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.2, stagger: 0.02 }, '-=0.14');

    const onEnter = () => openDropdown();
    const onLeave = () => closeDropdown();

    dropdown.addEventListener('mouseenter', onEnter);
    dropdown.addEventListener('mouseleave', onLeave);

    return () => {
      dropdown.removeEventListener('mouseenter', onEnter);
      dropdown.removeEventListener('mouseleave', onLeave);
      if (desktopDropdownTl) desktopDropdownTl.kill();
      desktopDropdownTl = null;
      gsap.set(dropdownMenu, { clearProps: 'all' });
      gsap.set(dropdownItems, { clearProps: 'all' });
      setDropdownState(false);
    };
  });

  mm.add(COMPACT, () => {
    closeDrawer();
    setDropdownState(false);
    if (dropdownMenu) {
      gsap.set(dropdownMenu, { clearProps: 'all' });
      gsap.set(dropdownItems, { clearProps: 'all' });
    }
    return () => {
      closeDrawer();
      setDropdownState(false);
    };
  });

  mm.add(DESKTOP, () => {
    if (!scrollBtn) return;

    const speedUp = () => gsap.to(spinTween, { timeScale: 2.2, duration: 0.35 });
    const speedDown = () => gsap.to(spinTween, { timeScale: 1, duration: 0.35 });

    scrollBtn.addEventListener('mouseenter', speedUp);
    scrollBtn.addEventListener('mouseleave', speedDown);

    return () => {
      scrollBtn.removeEventListener('mouseenter', speedUp);
      scrollBtn.removeEventListener('mouseleave', speedDown);
      gsap.to(spinTween, { timeScale: 1, duration: 0.2 });
    };
  });

  mm.add(DESKTOP, () => {
    if (!vrBtn) return;

    const setVrX = gsap.quickSetter(vrBtn, 'x', 'px');
    const setVrY = gsap.quickSetter(vrBtn, 'y', 'px');

    const onMove = (e) => {
      const rect = vrBtn.getBoundingClientRect();
      setVrX((e.clientX - rect.left - rect.width / 2) * 0.14);
      setVrY((e.clientY - rect.top - rect.height / 2) * 0.18);
    };

    const onLeave = () => gsap.to(vrBtn, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });

    vrBtn.addEventListener('mousemove', onMove);
    vrBtn.addEventListener('mouseleave', onLeave);

    return () => {
      vrBtn.removeEventListener('mousemove', onMove);
      vrBtn.removeEventListener('mouseleave', onLeave);
      gsap.set(vrBtn, { clearProps: 'transform' });
    };
  });

  mm.add(DESKTOP, () => {
    if (!storyBtn || !storyArrow) return;

    const onEnter = () => gsap.to(storyArrow, { x: 6, duration: 0.25, ease: 'power2.out' });
    const onLeave = () => gsap.to(storyArrow, { x: 0, duration: 0.25, ease: 'power2.out' });

    storyBtn.addEventListener('mouseenter', onEnter);
    storyBtn.addEventListener('mouseleave', onLeave);

    return () => {
      storyBtn.removeEventListener('mouseenter', onEnter);
      storyBtn.removeEventListener('mouseleave', onLeave);
      gsap.set(storyArrow, { clearProps: 'transform' });
    };
  });

  mm.add(DESKTOP, () => {
    if (!dockContainer || !dockItems.length) return;

    const itemControllers = Array.from(dockItems).map((item) => ({
      el: item,
      isCenter: item.classList.contains('is-center'),
      setY: gsap.quickSetter(item, 'y', 'px'),
      setScale: gsap.quickSetter(item, 'scale')
    }));

    const onMove = (e) => {
      if (isDockAnimating) return;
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
    };

    const onLeave = () => gsap.to(dockItems, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });

    const dimHandlers = [];

    sideDockBtns.forEach((btn) => {
      const enter = () => {
        dockItems.forEach((other) => { if (other !== btn) other.style.opacity = '0.72'; });
        btn.style.opacity = '1';
      };
      const leave = () => {
        dockItems.forEach((other) => { other.style.opacity = '1'; });
      };
      btn.addEventListener('mouseenter', enter);
      btn.addEventListener('mouseleave', leave);
      dimHandlers.push({ btn, enter, leave });
    });

    dockContainer.addEventListener('mousemove', onMove);
    dockContainer.addEventListener('mouseleave', onLeave);

    return () => {
      dockContainer.removeEventListener('mousemove', onMove);
      dockContainer.removeEventListener('mouseleave', onLeave);
      dimHandlers.forEach(({ btn, enter, leave }) => {
        btn.removeEventListener('mouseenter', enter);
        btn.removeEventListener('mouseleave', leave);
      });
      dockItems.forEach((item) => { item.style.opacity = ''; });
      gsap.set(dockItems, { clearProps: 'transform' });
    };
  });

  mm.add(DESKTOP, () => {
    if (!resMainFrame || !resMainImg) return;

    const setFrameRotY = gsap.quickSetter(resMainFrame, 'rotateY', 'deg');
    const setFrameRotX = gsap.quickSetter(resMainFrame, 'rotateX', 'deg');
    const setImgX = gsap.quickSetter(resMainImg, 'x', 'px');
    const setImgY = gsap.quickSetter(resMainImg, 'y', 'px');

    const onMove = (e) => {
      const rect = resMainFrame.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setFrameRotY(relX * 8);
      setFrameRotX(-relY * 8);
      setImgX(relX * -8);
      setImgY(relY * -8);
    };

    const onLeave = () => {
      gsap.to(resMainFrame, { rotateY: 0, rotateX: 0, duration: 0.35, ease: 'power2.out' });
      gsap.to(resMainImg, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
    };

    resMainFrame.addEventListener('mousemove', onMove);
    resMainFrame.addEventListener('mouseleave', onLeave);

    return () => {
      resMainFrame.removeEventListener('mousemove', onMove);
      resMainFrame.removeEventListener('mouseleave', onLeave);
      gsap.set(resMainFrame, { clearProps: 'transform' });
      gsap.set(resMainImg, { clearProps: 'transform' });
    };
  });

  mm.add(DESKTOP, () => {
    if (!edBanner || !edVideo) return;

    const setVidY = gsap.quickSetter(edVideo, 'yPercent', '%');

    const onMove = (e) => {
      const rect = edBanner.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setVidY(relY * -5);
    };

    const onLeave = () => gsap.to(edVideo, { yPercent: 0, duration: 0.3, ease: 'power2.out' });

    edBanner.addEventListener('mousemove', onMove);
    edBanner.addEventListener('mouseleave', onLeave);

    return () => {
      edBanner.removeEventListener('mousemove', onMove);
      edBanner.removeEventListener('mouseleave', onLeave);
    };
  });

  mm.add(DESKTOP, () => {
    const rows = document.querySelectorAll('.habitats-num-item');
    const handlers = [];

    rows.forEach((row) => {
      const preview = row.querySelector('.habitats-num-preview');
      if (!preview) return;
      const setPreviewY = gsap.quickSetter(preview, 'yPercent', '%');

      const onMove = (e) => {
        const rect = row.getBoundingClientRect();
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        setPreviewY(-50 + relY * 14);
      };

      const onLeave = () => gsap.to(preview, { yPercent: -50, duration: 0.25, ease: 'power2.out' });

      row.addEventListener('mousemove', onMove);
      row.addEventListener('mouseleave', onLeave);
      handlers.push({ row, onMove, onLeave, preview });
    });

    return () => {
      handlers.forEach(({ row, onMove, onLeave, preview }) => {
        row.removeEventListener('mousemove', onMove);
        row.removeEventListener('mouseleave', onLeave);
        gsap.set(preview, { clearProps: 'transform' });
      });
    };
  });

  mm.add(DESKTOP, () => {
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
  });

  mm.add(DESKTOP, () => {
    const cards = document.querySelectorAll('.habitats-three-grid .h-grid-card');
    const handlers = [];

    cards.forEach((card, idx) => {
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

      const onMove = (e) => {
        const rect = frame.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        setFrameRotY(relX * 8);
        setFrameRotX(-relY * 8);
        setFrameY(-5);
        setImgScale(1.07);
        setImgX(relX * -10);
      };

      const onLeave = () => {
        gsap.to(frame, { rotateY: 0, rotateX: 0, y: 0, duration: 0.35, ease: 'power2.out' });
        gsap.to(img, { scale: 1, x: 0, duration: 0.35, ease: 'power2.out' });
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      handlers.push({ card, onMove, onLeave, frame, img });
    });

    return () => {
      handlers.forEach(({ card, onMove, onLeave, frame, img }) => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        gsap.set(frame, { clearProps: 'transform' });
        gsap.set(img, { clearProps: 'transform' });
      });
    };
  });

  mm.add(DESKTOP, () => {
    const rows = document.querySelectorAll('.np-row');
    if (!rows.length) return;

    const handlers = [];

    rows.forEach((row) => {
      const enter = () => gsap.to(row, {
        backgroundColor: 'rgba(244, 241, 236, 0.05)',
        duration: 0.3,
        ease: 'power2.out'
      });
      const leave = () => gsap.to(row, {
        backgroundColor: 'rgba(244, 241, 236, 0)',
        duration: 0.35,
        ease: 'power2.out'
      });

      row.addEventListener('mouseenter', enter);
      row.addEventListener('mouseleave', leave);
      handlers.push({ row, enter, leave });
    });

    return () => {
      handlers.forEach(({ row, enter, leave }) => {
        row.removeEventListener('mouseenter', enter);
        row.removeEventListener('mouseleave', leave);
        gsap.set(row, { clearProps: 'backgroundColor' });
      });
    };
  });

  mm.add(DESKTOP, () => {
    const footerWrap = document.querySelector('.site-footer .ft-wrap');
    if (!footerWrap) return;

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
  });

  const splitWords = (el) => {
    if (!el || el.dataset.splitDone === 'true') return [];
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    const inners = [];
    words.forEach((word, i) => {
      const outer = document.createElement('span');
      outer.className = 'ab-w';
      const inner = document.createElement('span');
      inner.className = 'ab-w-in';
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      inners.push(inner);
    });
    el.dataset.splitDone = 'true';
    return inners;
  };

  const story = document.getElementById('story');
  if (story) {
    const headLines = gsap.utils.toArray('.ab-story-title [data-split="word"]');
    const headWords = headLines.map((line) => splitWords(line));
    const introWords = splitWords(story.querySelector('.ab-story-intro'));

    const storyTl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: '.ab-story-head', start: 'top 82%', once: true }
    });

    storyTl.from('.ab-story-head .eyebrow', { y: 20, opacity: 0, duration: 0.55 });

    headWords.forEach((words, lineIdx) => {
      if (!words.length) return;
      storyTl.from(words, {
        yPercent: 118,
        rotation: lineIdx % 2 === 0 ? 4 : -4,
        duration: 1,
        ease: 'power4.out',
        stagger: {
          each: 0.085,
          from: lineIdx % 2 === 0 ? 'start' : 'end'
        }
      }, lineIdx === 0 ? '-=0.3' : '-=0.78');
    });

    if (introWords.length) {
      storyTl.from(introWords, {
        yPercent: 60,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: { each: 0.012, from: 'random' }
      }, '-=0.6');
    }

    headLines.forEach((line, i) => {
      gsap.fromTo(line,
        { xPercent: i % 2 === 0 ? -2.5 : 2.5 },
        {
          xPercent: i % 2 === 0 ? 2.5 : -2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ab-story-head',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );
    });

    const railFill = story.querySelector('.ab-rail-fill');
    if (railFill) {
      gsap.to(railFill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ab-rail',
          start: 'top 70%',
          end: 'bottom 80%',
          scrub: 0.4,
          invalidateOnRefresh: true
        }
      });
    }

    story.querySelectorAll('.ab-step').forEach((step, idx) => {
      const stamp = step.querySelector('.ab-stamp');
      const year = step.querySelector('.ab-year');
      const desc = step.querySelector('.ab-desc');
      const frame = step.querySelector('.ab-frame');
      const img = step.querySelector('.ab-frame img');
      const fromLeft = step.classList.contains('ab-media-left');

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: step, start: 'top 80%', once: true }
      });

      if (stamp) {
        tl.from(stamp, { scale: 0.6, opacity: 0, duration: 0.55, ease: 'back.out(2)' });
      }

      if (frame) {
        tl.from(frame, {
          clipPath: fromLeft ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
          duration: 0.95,
          ease: 'power3.inOut'
        }, '-=0.3');
      }

      if (img) {
        tl.from(img, { scale: 1.18, duration: 1.1, ease: 'power2.out' }, '<');
      }

      if (year) {
        tl.from(year, { y: 26, opacity: 0, duration: 0.6 }, '-=0.6');
      }

      if (desc) {
        tl.from(desc, { y: 16, opacity: 0, duration: 0.5 }, '-=0.4');
      }

      if (img) {
        gsap.fromTo(img,
          { yPercent: idx % 2 === 0 ? -6 : 6 },
          {
            yPercent: idx % 2 === 0 ? 6 : -6,
            ease: 'none',
            scrollTrigger: { trigger: step, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }
    });

    mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine)', () => {
      const handlers = [];

      story.querySelectorAll('.ab-media').forEach((media) => {
        const frame = media.querySelector('.ab-frame');
        const frameImg = media.querySelector('.ab-frame img');
        const tag = media.querySelector('.ab-media-tag span');
        if (!frame || !frameImg) return;

        const setRotY = gsap.quickSetter(frame, 'rotateY', 'deg');
        const setRotX = gsap.quickSetter(frame, 'rotateX', 'deg');
        const setImgX = gsap.quickSetter(frameImg, 'x', 'px');
        const setImgY = gsap.quickSetter(frameImg, 'y', 'px');

        const onMove = (e) => {
          const rect = frame.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          setRotY(relX * 8);
          setRotX(-relY * 8);
          setImgX(relX * -10);
          setImgY(relY * -10);
        };

        const onEnter = () => {
          gsap.to(frameImg, { scale: 1.06, duration: 0.5, ease: 'power3.out' });
          if (tag) gsap.to(tag, { letterSpacing: '0.34em', opacity: 1, duration: 0.5, ease: 'power3.out' });
        };

        const onLeave = () => {
          gsap.to(frame, { rotateY: 0, rotateX: 0, duration: 0.45, ease: 'power2.out' });
          gsap.to(frameImg, { x: 0, y: 0, scale: 1, duration: 0.45, ease: 'power2.out' });
          if (tag) gsap.to(tag, { letterSpacing: '0.26em', duration: 0.45, ease: 'power2.out' });
        };

        frame.addEventListener('mousemove', onMove);
        frame.addEventListener('mouseenter', onEnter);
        frame.addEventListener('mouseleave', onLeave);
        handlers.push({ frame, frameImg, tag, onMove, onEnter, onLeave });
      });

      return () => {
        handlers.forEach(({ frame, frameImg, tag, onMove, onEnter, onLeave }) => {
          frame.removeEventListener('mousemove', onMove);
          frame.removeEventListener('mouseenter', onEnter);
          frame.removeEventListener('mouseleave', onLeave);
          gsap.set([frame, frameImg], { clearProps: 'transform' });
          if (tag) gsap.set(tag, { clearProps: 'letterSpacing' });
        });
      };
    });
  }

  const purpose = document.getElementById('purpose');
  if (purpose) {
    const pImg = purpose.querySelector('.ab-purpose-img');
    if (pImg) {
      gsap.fromTo(pImg,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: purpose, start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
    }

    const pStamp = purpose.querySelector('.ab-purpose-stamp');
    if (pStamp) {
      gsap.from(pStamp, {
        scale: 0.4,
        rotation: -45,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: purpose, start: 'top 62%', once: true }
      });
    }

    const purposeTl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: '.ab-purpose-panel', start: 'top 78%', once: true }
    });

    purposeTl
      .from('.ab-p-eyebrow', { y: 18, opacity: 0, duration: 0.5 })
      .from('.ab-p-inner', { yPercent: 115, duration: 0.8, stagger: 0.1 }, '-=0.25')
      .from('.ab-p-desc', { y: 18, opacity: 0, duration: 0.55 }, '-=0.45')
      .from('.ab-mission-head > *', { y: 14, opacity: 0, duration: 0.45, stagger: 0.09 }, '-=0.4');

    ScrollTrigger.batch('.ab-m-item', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.from(batch, {
        y: 22,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.09
      })
    });
  }

  const voices = document.getElementById('voices');
  if (voices) {
    gsap.from('.ab-voices-head > *', {
      y: 22,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.ab-voices-head', start: 'top 86%', once: true }
    });

    const track = voices.querySelector('.ab-voices-track');
    const pin = voices.querySelector('.ab-voices-pin');
    const barFill = voices.querySelector('.ab-voices-bar-fill');

    mm.add('(min-width: 1024px)', () => {
      if (!track || !pin) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: voices,
          start: 'top top',
          end: () => '+=' + (distance() + window.innerHeight * 0.4),
          pin: pin,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (barFill) gsap.set(barFill, { scaleX: self.progress });
          }
        }
      });

      gsap.utils.toArray('.ab-voices-track .ab-voice').forEach((card, i) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          delay: i * 0.06,
          scrollTrigger: { trigger: voices, start: 'top 72%', once: true }
        });
      });

      return () => {
        tween.scrollTrigger && tween.scrollTrigger.kill();
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
        if (barFill) gsap.set(barFill, { clearProps: 'transform' });
      };
    });

    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.batch('.ab-voices-track .ab-voice', {
        start: 'top 94%',
        once: true,
        onEnter: (batch) => gsap.from(batch, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.08
        })
      });
    });
  }

  const faq = document.getElementById('faq');
  if (faq) {
    const faqTl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: '.ab-faq', start: 'top 80%', once: true }
    });

    faqTl
      .from('.ab-faq-side .eyebrow', { y: 20, opacity: 0, duration: 0.55 })
      .from('.ab-f-inner', { yPercent: 115, duration: 0.8, stagger: 0.12 }, '-=0.3')
      .from('.ab-faq-note, .ab-faq-link', { y: 16, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.45');

    ScrollTrigger.batch('.ab-q', {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.from(batch, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.07
      })
    });

    const items = faq.querySelectorAll('.ab-q');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setOpen = (item, open) => {
      const head = item.querySelector('.ab-q-head');
      const body = item.querySelector('.ab-q-body');
      item.classList.toggle('is-open', open);
      if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!body) return;
      gsap.killTweensOf(body);
      if (reduce) {
        gsap.set(body, { height: open ? 'auto' : 0 });
        ScrollTrigger.refresh();
        return;
      }
      gsap.to(body, {
        height: open ? 'auto' : 0,
        duration: open ? 0.5 : 0.42,
        ease: 'power3.inOut',
        onComplete: () => ScrollTrigger.refresh()
      });
    };

    items.forEach((item) => {
      const head = item.querySelector('.ab-q-head');
      if (!head) return;
      head.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          if (other !== item && other.classList.contains('is-open')) setOpen(other, false);
        });
        setOpen(item, willOpen);
      });
    });
  }

  let resizeTimer = null;
  let lastWidth = window.innerWidth;

  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    if (!isCompact()) closeDrawer();
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 220);
  });

  window.addEventListener('orientationchange', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 320);
  });
});

(() => {
  let dropItems = document.querySelectorAll('.lh-hdr .nav-item.dropdown');

  function closeDrops(except) {
    dropItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove('open');
      let t = item.querySelector('.dropdown-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }

  dropItems.forEach((item) => {
    let trigger = item.querySelector('.dropdown-trigger');
    let menu = item.querySelector('.dropdown-menu');
    if (!trigger || !menu) return;

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      let openNow = !item.classList.contains('open');
      closeDrops(item);
      item.classList.toggle('open', openNow);
      trigger.setAttribute('aria-expanded', openNow ? 'true' : 'false');
    }, true);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lh-hdr .nav-item.dropdown')) {
      closeDrops(null);
    }
  });

  let lhSec = document.getElementById('lh-sec');
  if (!lhSec) return;

  let lhBg = document.getElementById('lh-bg');
  let lhHTtl = document.getElementById('lh-h-ttl');
  let lhHSub = document.getElementById('lh-h-sub');
  let lhAudName = document.getElementById('lh-aud-name');
  let lhAudPill = document.querySelector('.lh-aud-pill');
  let lhMv = document.getElementById('lh-mv');
  let lhAudio = document.getElementById('lh-audio');
  let lhSndBtn = document.getElementById('lh-snd-btn');
  let lhWave = document.getElementById('lh-wave');
  let lhAudTime = document.getElementById('lh-aud-time');
  let lhOrbTxt = document.getElementById('lh-orb-txt');
  let lhOrbLbl = document.querySelector('.lh-orb-lbl');
  let lhArBtn = document.getElementById('lh-ar-btn');
  let lhOrbBtn = document.getElementById('lh-orb-btn');
  let lhJumpBtn = document.getElementById('lh-jump-btn');
  let lhAudBox = document.querySelector('.lh-aud-box');
  let lhBotLeft = document.querySelector('.lh-bot-left');

  let audioCtx = null;
  let synthTimer = null;
  let synthSec = 0;
  let forceSynth = false;

  function fmt(secVal) {
    if (!Number.isFinite(secVal) || secVal < 0) return '00:00';
    let s = Math.floor(secVal);
    let m = String(Math.floor(s / 60)).padStart(2, '0');
    let r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function setPlayState(playing) {
    if (!lhSndBtn) return;
    lhSndBtn.textContent = playing ? '❚❚' : '▶';
    lhSndBtn.classList.toggle('is-playing', playing);
    if (lhWave) lhWave.classList.toggle('is-active', playing);
  }

  function stopSynth() {
    clearInterval(synthTimer);
    synthTimer = null;
    synthSec = 0;
    setPlayState(false);
    if (lhAudTime) lhAudTime.textContent = '00:00';
  }

  function playRoarSynth() {
    try {
      let AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      let now = audioCtx.currentTime;
      let osc = audioCtx.createOscillator();
      let filter = audioCtx.createBiquadFilter();
      let gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(88, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.5);
      osc.frequency.exponentialRampToValueAtTime(52, now + 2.1);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 2.25);

      synthSec = 0;
      clearInterval(synthTimer);
      setPlayState(true);
      synthTimer = setInterval(() => {
        synthSec += 1;
        if (lhAudTime) lhAudTime.textContent = fmt(synthSec);
        if (synthSec >= 3) stopSynth();
      }, 1000);
    } catch (_) {
      setPlayState(false);
    }
  }

  function syncHero() {
    let sp = lhSec.dataset.species || 'AFRICAN LION';
    let sc = lhSec.dataset.sci || 'PANTHERA LEO';
    let sub = lhSec.dataset.sub || '';
    let bg = lhSec.dataset.bg || (lhBg && lhBg.getAttribute('src')) || '';
    let mdl = lhSec.dataset.model || (lhMv && lhMv.getAttribute('src')) || '';
    let aud = lhSec.dataset.audio || (lhAudio && lhAudio.getAttribute('src')) || '';
    let bd = lhSec.dataset.badge || `360° • ROAR • ${sp} •`;

    if (lhHTtl) lhHTtl.innerHTML = sp.replace(' ', '<br>');
    if (lhHSub && sub) lhHSub.textContent = sub;
    if (lhAudName) {
      lhAudName.textContent = sp.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
    }
    if (lhAudPill) lhAudPill.textContent = sc;
    if (lhOrbTxt) lhOrbTxt.textContent = bd;

    if (bg) {
      if (lhBg) lhBg.src = bg;
      document.documentElement.style.setProperty('--lh-bg', `url("${bg}")`);
    }

    if (mdl && lhMv && lhMv.getAttribute('src') !== encodeURI(mdl)) {
      lhMv.setAttribute('src', encodeURI(mdl));
    }

    if (aud && lhAudio) {
      lhAudio.src = encodeURI(aud);
      lhAudio.load();
    }
  }

  syncHero();

  if (lhAudio) {
    lhAudio.addEventListener('error', () => {
      forceSynth = true;
      if (lhSec.dataset.audioOptional === 'true' && lhAudBox) {
        lhAudBox.classList.add('is-off');
      }
    });

    lhAudio.addEventListener('loadedmetadata', () => {
      if (lhAudTime && lhAudio.currentTime === 0 && Number.isFinite(lhAudio.duration)) {
        lhAudTime.textContent = fmt(lhAudio.duration);
      }
    });

    lhAudio.addEventListener('timeupdate', () => {
      if (lhAudTime && !forceSynth) {
        lhAudTime.textContent = fmt(lhAudio.currentTime);
      }
    });

    lhAudio.addEventListener('ended', () => {
      setPlayState(false);
      if (lhAudTime) lhAudTime.textContent = '00:00';
    });
  }

  if (lhSndBtn) {
    lhSndBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (forceSynth || !lhAudio) {
        if (lhSndBtn.classList.contains('is-playing')) {
          stopSynth();
        } else {
          playRoarSynth();
        }
        return;
      }

      if (!lhAudio.paused) {
        lhAudio.pause();
        setPlayState(false);
        return;
      }

      lhAudio.play().then(() => {
        setPlayState(true);
      }).catch(() => {
        forceSynth = true;
        playRoarSynth();
      });
    });
  }

  let lhArModal = document.getElementById('lh-ar-modal');
  let lhArBackdrop = document.getElementById('lh-ar-backdrop');
  let lhArClose = document.getElementById('lh-ar-close');
  let lhArLaunch = document.getElementById('lh-ar-launch');
  let lhArLink = document.getElementById('lh-ar-link');
  let lhArHref = (lhArLink && lhArLink.getAttribute('href')) || '';
  let lhMobileQuery = window.matchMedia('(max-width: 768px)');
  let lhArLastFocus = null;

  function lhIsMobile() {
    let ua = navigator.userAgent || '';
    return lhMobileQuery.matches || /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(ua);
  }

  function lhLaunchAr() {
    if (lhMv && lhMv.canActivateAR) {
      lhMv.activateAR();
      return;
    }
    if (lhArHref) {
      window.location.href = lhArHref;
      return;
    }
    if (lhMv) lhMv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function lhOpenArModal() {
    if (!lhArModal) return;
    lhArLastFocus = document.activeElement;
    lhArModal.hidden = false;
    document.body.classList.add('lh-ar-open');
    window.requestAnimationFrame(() => {
      lhArModal.classList.add('is-open');
      if (lhArLaunch) lhArLaunch.focus();
    });
  }

  function lhCloseArModal() {
    if (!lhArModal || lhArModal.hidden) return;
    lhArModal.classList.remove('is-open');
    document.body.classList.remove('lh-ar-open');
    window.setTimeout(() => {
      lhArModal.hidden = true;
    }, 280);
    if (lhArLastFocus && lhArLastFocus.focus) lhArLastFocus.focus();
  }

  if (lhMv && lhArBtn && lhArBtn.classList.contains('is-soon')) {
    lhMv.addEventListener('load', () => {
      lhArBtn.classList.remove('is-soon');
      lhArBtn.removeAttribute('aria-disabled');
    }, { once: true });
  }

  if (lhArBtn) {
    lhArBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (lhIsMobile()) {
        if (lhArHref) {
          window.location.href = lhArHref;
        } else {
          lhLaunchAr();
        }
        return;
      }
      if (lhArModal) {
        lhOpenArModal();
        return;
      }
      lhLaunchAr();
    });
  }

  if (lhArLaunch) {
    lhArLaunch.addEventListener('click', (e) => {
      e.preventDefault();
      lhLaunchAr();
    });
  }

  if (lhArClose) {
    lhArClose.addEventListener('click', lhCloseArModal);
  }

  if (lhArBackdrop) {
    lhArBackdrop.addEventListener('click', lhCloseArModal);
  }

  if (lhArModal) {
    lhArModal.addEventListener('click', (e) => {
      if (e.target === lhArModal) lhCloseArModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lhArModal.hidden) lhCloseArModal();
    });
  }

  function updateRotateText() {
    if (!lhMv || !lhOrbLbl) return;
    lhOrbLbl.textContent = lhMv.hasAttribute('auto-rotate') ? '360°' : 'STOP';
  }

  updateRotateText();

  if (lhOrbBtn && lhMv) {
    lhOrbBtn.addEventListener('click', () => {
      if (lhMv.hasAttribute('auto-rotate')) {
        lhMv.removeAttribute('auto-rotate');
      } else {
        lhMv.setAttribute('auto-rotate', '');
      }
      updateRotateText();
    });
  }

  const lhStage = lhMv || document.getElementById('lh-photo') || document.getElementById('lh-3d');

  if (lhJumpBtn && lhStage) {
    lhJumpBtn.addEventListener('click', () => {
      lhStage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  if (!lhMv && lhOrbBtn && lhStage) {
    lhOrbBtn.addEventListener('click', () => {
      const still = lhStage.classList.toggle('is-still');
      if (lhOrbLbl) lhOrbLbl.textContent = still ? 'STOP' : '360°';
    });
  }

  if (window.gsap) {
    gsap.from('.lh-top-left, .lh-aud-box', {
      y: 20,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.lh-3d, .lh-bot-left, .lh-bot-right', {
      y: 22,
      opacity: 0,
      duration: 0.8,
      delay: 0.1,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.to('.lh-orb-svg', {
      rotation: 360,
      transformOrigin: '50% 50%',
      repeat: -1,
      duration: 14,
      ease: 'none'
    });

    if (window.innerWidth >= 1024) {
      lhSec.addEventListener('mousemove', (e) => {
        let rect = lhSec.getBoundingClientRect();
        let nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        let ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        if (lhAudBox) {
          gsap.to(lhAudBox, { x: nx * 7, y: ny * 5, duration: 0.45, ease: 'power2.out' });
        }
        if (lhBotLeft) {
          gsap.to(lhBotLeft, { x: nx * -5, y: ny * -4, duration: 0.45, ease: 'power2.out' });
        }
      });

      lhSec.addEventListener('mouseleave', () => {
        if (lhAudBox) gsap.to(lhAudBox, { x: 0, y: 0, duration: 0.45, ease: 'power2.out' });
        if (lhBotLeft) gsap.to(lhBotLeft, { x: 0, y: 0, duration: 0.45, ease: 'power2.out' });
      });
    }
  }
})();

(() => {
  if (!window.gsap || !document.getElementById('lh-sec')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.ticker.lagSmoothing(500, 33);

  const DESKTOP = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
  const mm = gsap.matchMedia();

  const bar = document.createElement('div');
  bar.className = 'lx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      invalidateOnRefresh: true
    }
  });

  const lxSec = document.getElementById('lh-sec');
  const lxSpecies = (lxSec && lxSec.dataset.species) || 'AFRICAN LION';

  const marks = [
    ['lh-sec', '01', lxSpecies],
    ['archive', '02', 'SPECIES FILE'],
    ['numbers', '03', 'IN NUMBERS'],
    ['residents', '04', 'OUR RESIDENTS'],
    ['habitats-editorial', '05', 'HABITAT'],
    ['conservation', '06', 'CONSERVATION'],
    ['visit', '07', 'VISIT']
  ].filter((m) => document.getElementById(m[0]));

  if (marks.length > 1) {
    const hud = document.createElement('div');
    hud.className = 'lx-hud';
    hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML = '<span class="lx-hud-no">01</span><span class="lx-hud-sep"></span><span class="lx-hud-name">' + lxSpecies + '</span>';
    document.body.appendChild(hud);

    const hudNo = hud.querySelector('.lx-hud-no');
    const hudName = hud.querySelector('.lx-hud-name');
    let hudCurrent = '';

    const setHud = (no, name) => {
      if (hudCurrent === no) return;
      hudCurrent = no;
      gsap.timeline({ defaults: { duration: 0.22, ease: 'power2.out' } })
        .to([hudNo, hudName], { opacity: 0, y: -5 })
        .add(() => {
          hudNo.textContent = no;
          hudName.textContent = name;
        })
        .fromTo([hudNo, hudName], { opacity: 0, y: 5 }, { opacity: 1, y: 0 });
    };

    marks.forEach(([id, no, name]) => {
      ScrollTrigger.create({
        trigger: '#' + id,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setHud(no, name),
        onEnterBack: () => setHud(no, name)
      });
    });

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top -80',
      end: 'bottom bottom',
      toggleClass: { targets: hud, className: 'is-on' }
    });
  }

  const quietTargets = [
    '.np-thumb',
    '.conservation-media',
    '.fn-collage-card'
  ].join(', ');

  ScrollTrigger.batch(document.querySelectorAll(quietTargets), {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'clipPath'
        }
      );
    }
  });

  mm.add(DESKTOP, () => {
    const cursor = document.createElement('div');
    cursor.className = 'lx-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="lx-cursor-dot"></span><span class="lx-cursor-ring"></span>';
    document.body.appendChild(cursor);

    const ring = cursor.querySelector('.lx-cursor-ring');
    const dot = cursor.querySelector('.lx-cursor-dot');

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.42, ease: 'power3' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.42, ease: 'power3' });
    const dxTo = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
    const dyTo = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });

    let px = 0;
    let py = 0;
    let queued = false;
    let shown = false;

    const flush = () => {
      queued = false;
      xTo(px);
      yTo(py);
      dxTo(0);
      dyTo(0);
      if (!shown) {
        shown = true;
        gsap.to(cursor, { opacity: 1, duration: 0.3 });
      }
    };

    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(flush);
    };

    const hot = document.querySelectorAll('a, button, .dock-item, .habitats-num-item, .h-grid-card');

    const grow = () => gsap.to(ring, { scale: 1.9, opacity: 0.55, duration: 0.3, ease: 'power3.out' });
    const shrink = () => gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' });

    hot.forEach((el) => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    const onLeaveDoc = () => gsap.to(cursor, { opacity: 0, duration: 0.2 });
    const onEnterDoc = () => gsap.to(cursor, { opacity: 1, duration: 0.2 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveDoc);
    document.addEventListener('mouseenter', onEnterDoc);
    document.body.classList.add('lx-has-cursor');

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveDoc);
      document.removeEventListener('mouseenter', onEnterDoc);
      hot.forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
      document.body.classList.remove('lx-has-cursor');
      cursor.remove();
    };
  });

  mm.add(DESKTOP, () => {
    const letters = document.querySelectorAll('.lh-h-ttl');
    if (!letters.length) return;

    const tween = gsap.to('.lh-bg', {
      yPercent: 8,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: {
        trigger: '#lh-sec',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5
      }
    });

    return () => tween.scrollTrigger && tween.scrollTrigger.kill();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      gsap.to(window, {
        duration: 0.9,
        ease: 'power2.inOut',
        scrollTo: { y: target, offsetY: 72, autoKill: true }
      });
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
})();

(() => {
  const host = document.getElementById('residentsDock');
  if (!host || !host.dataset.residents) return;

  const go = (el) => {
    const href = el && el.dataset && el.dataset.href;
    if (href) window.location.href = href;
  };

  let hasLinks = false;
  try {
    const parsed = JSON.parse(host.dataset.residents);
    hasLinks = Array.isArray(parsed) && parsed.some((r) => r && r.href);
  } catch (err) {
    hasLinks = false;
  }
  if (!hasLinks) return;

  const frame = document.getElementById('resMainFrame');
  if (frame) {
    frame.classList.add('is-linked');
    frame.setAttribute('role', 'link');
    frame.setAttribute('tabindex', '0');
    frame.addEventListener('click', () => go(frame));
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go(frame);
      }
    });
  }

  const meta = document.getElementById('resMeta');
  if (meta && frame) {
    meta.style.cursor = 'pointer';
    meta.addEventListener('click', () => go(frame));
  }
})();

(() => {
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-wip]');
    if (!link) return;
    e.preventDefault();
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('.topic-pill');
  const topicInput = document.getElementById('selectedTopic');
  const contactForm = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (topicInput) topicInput.value = pill.dataset.topic;
      gsap.fromTo(pill, { scale: 0.94 }, { scale: 1, duration: 0.28, ease: 'back.out(2)' });
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const topicVal = (topicInput && topicInput.value ? topicInput.value : 'General Visit').toLowerCase();
      if (feedback) {
        feedback.textContent = `Thank you — your ${topicVal} inquiry has been received.`;
        gsap.fromTo(feedback, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
      }
      contactForm.reset();
      pills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
      if (topicInput) topicInput.value = 'General Visit';
    });
  }

  const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  introTl
    .from('.c-line-h', { scaleX: 0, duration: 0.75, ease: 'power2.inOut' })
    .from('.c-crosshair', { opacity: 0, scale: 0.5, duration: 0.4, stagger: 0.1 }, '-=0.45')
    .from('.contact-eyebrow', { y: 14, opacity: 0, duration: 0.55 }, '-=0.35')
    .from('.contact-main-title .line-inner', { yPercent: 105, duration: 0.8, stagger: 0.12 }, '-=0.4')
    .from('.contact-lead', { y: 16, opacity: 0, duration: 0.6 }, '-=0.45')
    .from('.contact-form-col', { y: 28, opacity: 0, duration: 0.75 }, '-=0.65');

  gsap.from('.contact-meta-row', {
    y: 18,
    opacity: 0,
    duration: 0.55,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.contact-details-grid',
      start: 'top 86%',
      once: true
    }
  });

  gsap.from('.contact-photo-card', {
    y: 22,
    opacity: 0,
    duration: 0.65,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.contact-details-grid',
      start: 'top 86%',
      once: true
    }
  });

  gsap.to('.contact-photo-frame img', {
    yPercent: 6,
    ease: 'none',
    scrollTrigger: {
      trigger: '.contact-photo-frame',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
});

(() => {
  const page = document.querySelector('.ct-page');
  if (!page) return;

  const hours = document.getElementById('ctHours');
  if (hours) {
    const today = new Date().getDay();
    const row = hours.querySelector('[data-day="' + today + '"]');
    if (row) row.classList.add('is-today');
  }

  const softNote = (el, text) => {
    if (!el) return;
    el.textContent = text;
    if (!window.gsap) return;
    gsap.fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
  };

  const form = document.getElementById('ctForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('ctNote');
      const name = document.getElementById('ctName');
      const email = document.getElementById('ctEmail');
      const message = document.getElementById('ctMessage');
      const missing = [name, email, message].filter((f) => f && !f.value.trim());
      if (missing.length) {
        softNote(note, 'Please fill in your name, email and message.');
        if (window.gsap) {
          gsap.fromTo(missing, { x: -5 }, { x: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)', stagger: 0.05 });
        }
        if (missing[0] && missing[0].focus) missing[0].focus();
        return;
      }
      softNote(note, 'Nothing was sent — this prototype has no mailbox behind it. Please email hello@gizazoo.example instead.');
    });
  }

  const subForm = document.getElementById('ctSubForm');
  if (subForm) {
    subForm.addEventListener('submit', (e) => {
      e.preventDefault();
      softNote(document.getElementById('ctSubNote'), 'Not connected in this prototype — your address was not collected, sent or stored.');
    });
  }

  if (!window.gsap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const DESKTOP = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
  const mm = gsap.matchMedia();

  if (document.getElementById('ct-hero')) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .from('#ct-hero .ct-eyebrow', { y: 16, opacity: 0, duration: 0.5 })
      .from('#ct-hero .ct-line-inner', { yPercent: 108, duration: 0.95, stagger: 0.11, ease: 'power4.out' }, '-=0.25')
      .from('#ct-hero .ct-hero-sub', { y: 18, opacity: 0, duration: 0.6 }, '-=0.55')
      .from('#ct-hero .ct-chip', { y: 22, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.4')
      .from('#ct-hero .ct-scroll', { opacity: 0, duration: 0.5 }, '-=0.3')
      .from('#ct-hero .ct-scroll-rule', { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, '-=0.4');
  }

  gsap.utils.toArray('.ct-page .ct-head').forEach((head) => {
    gsap.from(head.querySelectorAll('.heading-inner'), {
      yPercent: 108,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power4.out',
      scrollTrigger: { trigger: head, start: 'top 86%', once: true }
    });
  });

  gsap.utils.toArray('.ct-page .ct-letters-title').forEach((head) => {
    gsap.from(head.querySelectorAll('.ct-line-inner'), {
      yPercent: 108,
      duration: 0.85,
      stagger: 0.1,
      ease: 'power4.out',
      scrollTrigger: { trigger: head, start: 'top 86%', once: true }
    });
  });

  gsap.utils.toArray('.ct-page .ct-anim').forEach((el) => {
    gsap.from(el, {
      y: 18,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true }
    });
  });

  ScrollTrigger.batch('.ct-chan', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.from(batch, {
      x: -18,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.09
    })
  });

  ScrollTrigger.batch('.ct-field, .ct-submit', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.from(batch, {
      y: 16,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.07
    })
  });

  ScrollTrigger.batch('.ct-access-item', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => gsap.from(batch, {
      y: 14,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.out',
      stagger: 0.06
    })
  });

  gsap.utils.toArray('.ct-hour-row').forEach((row) => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: row, start: 'top 94%', once: true },
      defaults: { ease: 'power3.out' }
    });
    tl.from(row.querySelector('.ct-day'), { y: 14, opacity: 0, duration: 0.45 })
      .from(row.querySelector('.ct-rule'), { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, '-=0.3')
      .from(row.querySelector('.ct-time'), { opacity: 0, duration: 0.4 }, '-=0.45');
    if (row.classList.contains('is-today')) {
      tl.fromTo(row, { backgroundColor: 'rgba(34, 48, 35, 0.1)' },
        { backgroundColor: 'rgba(34, 48, 35, 0)', duration: 1.1, ease: 'power2.out' }, '-=0.2');
    }
  });

  ScrollTrigger.batch('.ct-dir-card', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.from(batch, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.1
    })
  });

  mm.add(DESKTOP, () => {
    const bg = document.getElementById('ctHeroBg');
    const hero = document.getElementById('ct-hero');
    if (!bg || !hero) return;
    const st = gsap.to(bg, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
    });
    return () => st.kill();
  });

  mm.add(DESKTOP, () => {
    const cards = gsap.utils.toArray('.ct-dir-card');
    const handlers = [];

    cards.forEach((card) => {
      const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        rotY(((e.clientX - r.left) / r.width - 0.5) * 9);
        rotX(((e.clientY - r.top) / r.height - 0.5) * -7);
      };
      const onLeave = () => { rotY(0); rotX(0); };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      handlers.push({ card, onMove, onLeave });
    });

    return () => handlers.forEach((h) => {
      h.card.removeEventListener('mousemove', h.onMove);
      h.card.removeEventListener('mouseleave', h.onLeave);
      gsap.set(h.card, { clearProps: 'transform' });
    });
  });

  mm.add(DESKTOP, () => {
    const buttons = ['ctSubmit', 'ctSubBtn'].map((id) => document.getElementById(id)).filter(Boolean);
    const handlers = [];

    buttons.forEach((btn) => {
      const toX = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
      const toY = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });

      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        toX((e.clientX - (r.left + r.width / 2)) * 0.22);
        toY((e.clientY - (r.top + r.height / 2)) * 0.3);
      };
      const onLeave = () => { toX(0); toY(0); };

      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
      handlers.push({ btn, onMove, onLeave });
    });

    return () => handlers.forEach((h) => {
      h.btn.removeEventListener('mousemove', h.onMove);
      h.btn.removeEventListener('mouseleave', h.onLeave);
      gsap.set(h.btn, { clearProps: 'transform' });
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
})();


(() => {
  const page = document.querySelector('.hb-page');
  if (!page || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const FINE = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
  const mm = gsap.matchMedia();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const HEAD_MOVES = {
    'hb-title-a': { xPercent: -16, yPercent: 108, rotation: 0, each: 0.11, from: 'start', ease: 'power4.out' },
    'hb-title-b': { xPercent: 14, yPercent: 112, rotation: 2.5, each: 0.16, from: 'end', ease: 'expo.out' },
    'hb-title-c': { xPercent: -22, yPercent: 100, rotation: -2, each: 0.09, from: 'start', ease: 'power3.out' },
    'hb-title-d': { xPercent: 18, yPercent: 118, rotation: 3, each: 0.14, from: 'start', ease: 'back.out(1.4)' },
    'hb-title-e': { xPercent: -12, yPercent: 106, rotation: -1.5, each: 0.13, from: 'end', ease: 'expo.out' },
    'hb-title-f': { xPercent: 20, yPercent: 115, rotation: 2, each: 0.18, from: 'start', ease: 'power4.out' }
  };

  page.querySelectorAll('.hb-title').forEach((title) => {
    const key = [...title.classList].find((c) => HEAD_MOVES[c]);
    const m = HEAD_MOVES[key] || HEAD_MOVES['hb-title-a'];
    const lines = title.querySelectorAll('.hb-l-in');
    if (!lines.length) return;

    if (reduce) {
      gsap.set(lines, { opacity: 1, clearProps: 'transform' });
      return;
    }

    gsap.fromTo(lines,
      { yPercent: m.yPercent, xPercent: m.xPercent, rotation: m.rotation, opacity: 0 },
      {
        yPercent: 0,
        xPercent: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.05,
        ease: m.ease,
        stagger: { each: m.each, from: m.from },
        clearProps: 'transform',
        scrollTrigger: { trigger: title, start: 'top 86%', once: true }
      }
    );
  });

  if (!reduce) {
    ScrollTrigger.batch('.hb-anim', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1, clearProps: 'transform' }
      )
    });
  }

  page.querySelectorAll('.hb-ghost').forEach((ghost, i) => {
    gsap.fromTo(ghost,
      { yPercent: i % 2 === 0 ? 14 : -14, xPercent: i % 2 === 0 ? -3 : 3 },
      {
        yPercent: i % 2 === 0 ? -14 : 14,
        xPercent: i % 2 === 0 ? 3 : -3,
        ease: 'none',
        scrollTrigger: {
          trigger: ghost.closest('.hb-sec') || ghost,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6
        }
      }
    );
  });

  page.querySelectorAll('.hb-media, .hb-band, .hb-cs-figure').forEach((media, i) => {
    const frame = media.querySelector('.hb-frame');
    const img = media.querySelector('.hb-frame img');
    const cap = media.querySelector('.hb-cap, .hb-cs-cap');
    if (!frame || !img) return;

    const dirs = [
      'inset(0% 0% 100% 0%)',
      'inset(0% 100% 0% 0%)',
      'inset(100% 0% 0% 0%)',
      'inset(0% 0% 0% 100%)'
    ];
    const from = dirs[i % dirs.length];
    const spin = i % 2 === 0 ? 1.4 : -1.4;

    const tl = gsap.timeline({
      scrollTrigger: { trigger: media, start: 'top 85%', once: true }
    });

    if (reduce) {
      gsap.set([frame, img], { clearProps: 'all' });
      if (cap) gsap.set(cap, { opacity: 1, clearProps: 'transform' });
    } else {
      tl.fromTo(frame,
        { clipPath: from },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut', clearProps: 'clipPath' }
      );

      tl.fromTo(img,
        { scale: 1.22, rotation: spin },
        { scale: 1, rotation: 0, duration: 1.2, ease: 'power2.out' },
        '<'
      );

      if (cap) {
        tl.fromTo(cap,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
          '-=0.5'
        );
      }
    }

    gsap.fromTo(img,
      { yPercent: i % 2 === 0 ? -5 : 5 },
      {
        yPercent: i % 2 === 0 ? 5 : -5,
        ease: 'none',
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true }
      }
    );
  });

  const csImg = page.querySelector('.hb-cs-img');
  if (csImg) {
    gsap.fromTo(csImg,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: '.hb-cs-split', start: 'top bottom', end: 'bottom top', scrub: true }
      }
    );
  }

  const overview = document.getElementById('hb-overview');
  if (overview) {
    overview.querySelectorAll('.hb-bar').forEach((bar, i) => {
      const fill = bar.querySelector('.hb-bar-fill');
      const pct = parseFloat(bar.dataset.pct) / 100;
      if (!fill || !pct) return;

      gsap.fromTo(fill,
        { scaleX: 0 },
        {
          scaleX: pct,
          duration: reduce ? 0 : 1.3,
          ease: 'power3.inOut',
          delay: reduce ? 0 : i * 0.14,
          scrollTrigger: { trigger: bar, start: 'top 90%', once: true }
        }
      );

      if (!reduce) {
        gsap.fromTo(bar.querySelectorAll('.hb-bar-name, .hb-bar-note'),
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: { trigger: bar, start: 'top 92%', once: true }
          }
        );
      }
    });

    page.querySelectorAll('.hb-count').forEach((el) => {
      const to = parseInt(el.dataset.to, 10);
      if (!to) return;
      const plain = to === 1891;
      el.textContent = '0';

      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          if (reduce) {
            el.textContent = plain ? String(to) : to.toLocaleString();
            return;
          }
          const o = { v: 0 };
          gsap.to(o, {
            v: to,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => {
              const n = Math.round(o.v);
              el.textContent = plain ? String(n) : n.toLocaleString();
            }
          });
        }
      });
    });

    ScrollTrigger.batch('.hb-metric', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => {
        if (reduce) return;
        gsap.fromTo(batch,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }
        );
      }
    });
  }

  if (!reduce) {
    ScrollTrigger.batch('.hb-fact, .hb-sp, .hb-cs-item', {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' }
      )
    });

    ScrollTrigger.batch('.hb-vs-card', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.09, clearProps: 'transform' }
      )
    });
  }

  mm.add(FINE, () => {
    const cleanups = [];

    page.querySelectorAll('.hb-media, .hb-cs-figure').forEach((media) => {
      const frame = media.querySelector('.hb-frame');
      const img = media.querySelector('.hb-frame img');
      if (!frame || !img) return;

      const rotY = gsap.quickTo(frame, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const rotX = gsap.quickTo(frame, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const imgX = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power3.out' });
      const imgY = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power3.out' });
      const imgS = gsap.quickTo(img, 'scale', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e) => {
        const r = frame.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rotY(nx * 7);
        rotX(-ny * 7);
        imgX(nx * -10);
        imgY(ny * -10);
      };

      const onEnter = () => imgS(1.05);
      const onLeave = () => {
        rotY(0);
        rotX(0);
        imgX(0);
        imgY(0);
        imgS(1);
      };

      frame.addEventListener('mousemove', onMove);
      frame.addEventListener('mouseenter', onEnter);
      frame.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        frame.removeEventListener('mousemove', onMove);
        frame.removeEventListener('mouseenter', onEnter);
        frame.removeEventListener('mouseleave', onLeave);
        gsap.set([frame, img], { clearProps: 'rotationX,rotationY,x,y,scale' });
      });
    });

    page.querySelectorAll('.hb-vs-card').forEach((card) => {
      const cRotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const cRotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const cY = gsap.quickTo(card, 'y', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        cRotY(nx * 6);
        cRotX(-ny * 6);
        cY(-5);
      };

      const onLeave = () => {
        cRotY(0);
        cRotX(0);
        cY(0);
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        gsap.set(card, { clearProps: 'rotationX,rotationY,y' });
      });
    });

    return () => cleanups.forEach((fn) => fn());
  });
})();


(() => {
  const page = document.querySelector('.ex-page');
  if (!page || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const FINE = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
  const mm = gsap.matchMedia();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const HEAD_MOVES = {
    'ex-title-a': { xPercent: -18, yPercent: 110, rotation: 0, each: 0.12, from: 'start', ease: 'power4.out' },
    'ex-title-b': { xPercent: 22, yPercent: 104, rotation: 2.5, each: 0.17, from: 'end', ease: 'expo.out' },
    'ex-title-c': { xPercent: -26, yPercent: 98, rotation: -2, each: 0.1, from: 'start', ease: 'power3.out' },
    'ex-title-d': { xPercent: 14, yPercent: 120, rotation: 3.5, each: 0.15, from: 'start', ease: 'back.out(1.5)' },
    'ex-title-e': { xPercent: -14, yPercent: 108, rotation: -1.5, each: 0.13, from: 'end', ease: 'expo.out' },
    'ex-title-f': { xPercent: 24, yPercent: 116, rotation: 1.5, each: 0.2, from: 'start', ease: 'power4.out' }
  };

  page.querySelectorAll('.ex-title').forEach((title) => {
    const key = [...title.classList].find((c) => HEAD_MOVES[c]);
    const m = HEAD_MOVES[key] || HEAD_MOVES['ex-title-a'];
    const lines = title.querySelectorAll('.ex-l-in');
    if (!lines.length) return;

    if (reduce) {
      gsap.set(lines, { opacity: 1, clearProps: 'transform' });
      return;
    }

    gsap.fromTo(lines,
      { yPercent: m.yPercent, xPercent: m.xPercent, rotation: m.rotation, opacity: 0 },
      {
        yPercent: 0,
        xPercent: 0,
        rotation: 0,
        opacity: 1,
        duration: 1.05,
        ease: m.ease,
        stagger: { each: m.each, from: m.from },
        clearProps: 'transform',
        scrollTrigger: { trigger: title, start: 'top 86%', once: true }
      }
    );
  });

  if (!reduce) {
    ScrollTrigger.batch('.ex-anim', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62, ease: 'power3.out', stagger: 0.1, clearProps: 'transform' }
      )
    });
  }

  page.querySelectorAll('.ex-ghost').forEach((ghost, i) => {
    const deep = ghost.classList.contains('ex-ghost-deep');
    const right = ghost.classList.contains('ex-ghost-right');
    const amp = deep ? 26 : 14;
    const drift = right ? -5 : 3;
    gsap.fromTo(ghost,
      { yPercent: i % 2 === 0 ? amp : -amp, xPercent: right ? 0 : -drift, scale: deep ? 1.04 : 1 },
      {
        yPercent: i % 2 === 0 ? -amp : amp,
        xPercent: drift,
        scale: deep ? 0.92 : 1,
        ease: 'none',
        scrollTrigger: {
          trigger: ghost.closest('.ex-sec') || ghost,
          start: 'top bottom',
          end: 'bottom top',
          scrub: deep ? 0.9 : 0.6
        }
      }
    );
  });

  const REVEALS = {
    'wipe-left': { from: 'inset(0% 100% 0% 0%)', scale: 1.2, rot: 0 },
    'wipe-right': { from: 'inset(0% 0% 0% 100%)', scale: 1.18, rot: 0 },
    'curtain': { from: 'inset(100% 0% 0% 0%)', scale: 1.16, rot: 0 },
    'curtain-up': { from: 'inset(0% 0% 100% 0%)', scale: 1.16, rot: 0 },
    'settle': { from: 'inset(6% 6% 6% 6%)', scale: 1.26, rot: 1.6 },
    'settle-alt': { from: 'inset(8% 4% 8% 4%)', scale: 1.24, rot: -1.6 }
  };

  page.querySelectorAll('.ex-media, .ex-band').forEach((media, i) => {
    const frame = media.querySelector('.ex-frame');
    const img = media.querySelector('.ex-frame img');
    const cap = media.querySelector('.ex-cap');
    if (!frame || !img) return;

    const spec = REVEALS[media.dataset.reveal] || REVEALS['curtain'];

    if (reduce) {
      gsap.set([frame, img], { clearProps: 'all' });
      if (cap) gsap.set(cap, { opacity: 1, clearProps: 'transform' });
    } else {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: media, start: 'top 85%', once: true }
      });

      tl.fromTo(frame,
        { clipPath: spec.from },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power3.inOut', clearProps: 'clipPath' }
      );

      tl.fromTo(img,
        { scale: spec.scale, rotation: spec.rot },
        { scale: 1, rotation: 0, duration: 1.25, ease: 'power2.out' },
        '<'
      );

      if (cap) {
        tl.fromTo(cap,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
          '-=0.55'
        );
      }
    }

    gsap.fromTo(img,
      { yPercent: i % 2 === 0 ? -5 : 5 },
      {
        yPercent: i % 2 === 0 ? 5 : -5,
        ease: 'none',
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true }
      }
    );
  });

  const vr2 = document.getElementById('ex-vr-02');
  if (vr2 && !reduce) {
    gsap.fromTo(vr2.querySelectorAll('.ex-r2-copy .ex-body, .ex-r2-copy .ex-do-item'),
      { x: -34, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform',
        scrollTrigger: { trigger: '.ex-r2-copy', start: 'top 86%', once: true }
      }
    );

    gsap.fromTo(vr2.querySelectorAll('.ex-r2-side'),
      { x: 38, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.ex-r2-side', start: 'top 88%', once: true }
      }
    );
  }

  const vr1 = document.getElementById('ex-vr-01');
  if (vr1 && !reduce) {
    gsap.fromTo(vr1.querySelectorAll('.ex-r1-copy .ex-do-item'),
      { x: -26, y: 16, opacity: 0 },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.16,
        clearProps: 'transform',
        scrollTrigger: { trigger: '.ex-r1-copy .ex-do', start: 'top 90%', once: true }
      }
    );
  }

  const vr3 = document.getElementById('ex-vr-03');
  if (vr3 && !reduce) {
    gsap.fromTo(vr3.querySelector('.ex-quest'),
      { y: 44, rotationX: 6, opacity: 0 },
      {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.ex-quest', start: 'top 88%', once: true }
      }
    );

    gsap.fromTo(vr3.querySelectorAll('.ex-quest-list li'),
      { x: 20, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.1,
        clearProps: 'transform',
        scrollTrigger: { trigger: '.ex-quest-list', start: 'top 92%', once: true }
      }
    );
  }

  if (!reduce) {
    ScrollTrigger.batch('.ex-row', {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { x: 26, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07, clearProps: 'transform' }
      )
    });

    ScrollTrigger.batch('.ex-metric', {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', stagger: 0.09, clearProps: 'transform' }
      )
    });

    ScrollTrigger.batch('.ex-sp, .ex-cta-link', {
      start: 'top 95%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' }
      )
    });

    ScrollTrigger.batch('.ex-route-btn', {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.fromTo(batch,
        { y: 30, rotationX: 8, opacity: 0 },
        { y: 0, rotationX: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.11, clearProps: 'transform' }
      )
    });

    page.querySelectorAll('.ex-launch').forEach((bar) => {
      gsap.fromTo(bar,
        { clipPath: 'inset(0% 0% 100% 0%)', y: 26 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: { trigger: bar, start: 'top 92%', once: true }
        }
      );

      gsap.fromTo(bar.querySelectorAll('.ex-launch-k, .ex-launch-t, .ex-launch-note, .ex-launch-btn'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'transform',
          scrollTrigger: { trigger: bar, start: 'top 90%', once: true }
        }
      );
    });
  }

  if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
  page.querySelectorAll('.ex-route-btn[href^="#"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = document.querySelector(btn.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (reduce || !window.ScrollToPlugin) {
        target.scrollIntoView();
        return;
      }
      gsap.to(window, { duration: 1, scrollTo: { y: target, offsetY: 0 }, ease: 'power3.inOut' });
    });
  });

  const overview = document.getElementById('ex-overview');
  if (overview) {
    overview.querySelectorAll('.ex-bar').forEach((bar, i) => {
      const fill = bar.querySelector('.ex-bar-fill');
      const pct = parseFloat(bar.dataset.pct) / 100;
      if (!fill || !pct) return;

      gsap.fromTo(fill,
        { scaleX: 0 },
        {
          scaleX: pct,
          duration: reduce ? 0 : 1.3,
          ease: 'power3.inOut',
          delay: reduce ? 0 : i * 0.14,
          scrollTrigger: { trigger: bar, start: 'top 90%', once: true }
        }
      );

      if (!reduce) {
        gsap.fromTo(bar.querySelectorAll('.ex-bar-name, .ex-bar-note'),
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.08,
            clearProps: 'transform',
            scrollTrigger: { trigger: bar, start: 'top 92%', once: true }
          }
        );
      }
    });

    let mode = 'visitor';
    let seen = false;

    const counters = [...overview.querySelectorAll('.ex-count')];
    const readTarget = (el) => parseInt(el.dataset[mode], 10) || 0;
    const isPlain = (el) => el.dataset['plain' + mode.charAt(0).toUpperCase() + mode.slice(1)] === 'true';
    const render = (el, n) => {
      el.textContent = isPlain(el) ? String(n) : n.toLocaleString();
    };

    counters.forEach((el) => {
      el.textContent = '0';
      el._exVal = 0;
    });

    const runCounters = (dur) => {
      counters.forEach((el) => {
        const to = readTarget(el);
        if (reduce || dur === 0) {
          el._exVal = to;
          render(el, to);
          return;
        }
        const o = { v: el._exVal || 0 };
        gsap.killTweensOf(o);
        gsap.to(o, {
          v: to,
          duration: dur,
          ease: 'power2.out',
          onUpdate: () => {
            const n = Math.round(o.v);
            el._exVal = n;
            render(el, n);
          },
          onComplete: () => {
            el._exVal = to;
            render(el, to);
          }
        });
      });
    };

    ScrollTrigger.create({
      trigger: '.ex-metrics',
      start: 'top 92%',
      once: true,
      onEnter: () => {
        seen = true;
        runCounters(reduce ? 0 : 1.6);
      }
    });

    const note = overview.querySelector('.ex-mode-note');
    const swapText = (el, attr) => {
      const next = el.dataset[attr];
      if (next === undefined || next === el.textContent) return;
      if (reduce) {
        el.textContent = next;
        return;
      }
      gsap.fromTo(el,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -8,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            el.textContent = next;
            gsap.fromTo(el,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out', clearProps: 'transform' }
            );
          }
        }
      );
    };

    const setMode = (next) => {
      if (next === mode) return;
      mode = next;

      overview.querySelectorAll('.ex-mode').forEach((btn) => {
        const on = btn.dataset.mode === mode;
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      if (note) swapText(note, 'note' + mode.charAt(0).toUpperCase() + mode.slice(1));

      const suffix = mode.charAt(0).toUpperCase() + mode.slice(1);
      overview.querySelectorAll('.ex-metric-k').forEach((el) => swapText(el, 'k' + suffix));
      overview.querySelectorAll('.ex-metric-d').forEach((el) => swapText(el, 'd' + suffix));

      if (seen) {
        runCounters(reduce ? 0 : 0.85);
      } else {
        counters.forEach((el) => {
          el._exVal = 0;
          el.textContent = '0';
        });
      }

      if (!reduce) {
        gsap.fromTo(overview.querySelectorAll('.ex-metric'),
          { y: 12, opacity: 0.4 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' }
        );
      }
    };

    overview.querySelectorAll('.ex-mode').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });
  }

  const soundBtn = document.getElementById('exSoundBtn');
  const audio = document.getElementById('exAudio');
  const soundLabel = document.getElementById('exSoundLabel');
  const soundState = document.getElementById('exSoundState');
  const waves = page.querySelectorAll('.ex-wave');

  if (soundBtn && audio) {
    audio.muted = true;
    audio.volume = 0.55;

    let waveTl = null;
    if (!reduce && waves.length) {
      waveTl = gsap.to(waves, {
        scaleY: 3.4,
        duration: 0.42,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.09, from: 'center' },
        paused: true
      });
    }

    const setSound = (on) => {
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (soundLabel) soundLabel.textContent = on ? 'MUTE SAMPLE' : 'UNMUTE SAMPLE';
      if (soundState) soundState.textContent = on ? 'Playing' : 'Muted';

      if (on) {
        audio.muted = false;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            audio.muted = true;
            soundBtn.setAttribute('aria-pressed', 'false');
            if (soundLabel) soundLabel.textContent = 'UNMUTE SAMPLE';
            if (soundState) soundState.textContent = 'Blocked by the browser';
            if (waveTl) waveTl.pause(0);
            gsap.set(waves, { scaleY: 1 });
          });
        }
        if (waveTl) waveTl.play();
      } else {
        audio.muted = true;
        audio.pause();
        if (waveTl) waveTl.pause(0);
        gsap.set(waves, { scaleY: 1 });
      }
    };

    soundBtn.addEventListener('click', () => {
      setSound(soundBtn.getAttribute('aria-pressed') !== 'true');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && soundBtn.getAttribute('aria-pressed') === 'true') setSound(false);
    });
  }

  mm.add(FINE, () => {
    const cleanups = [];

    page.querySelectorAll('.ex-media').forEach((media) => {
      const frame = media.querySelector('.ex-frame');
      const img = media.querySelector('.ex-frame img');
      if (!frame || !img) return;

      const rotY = gsap.quickTo(frame, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const rotX = gsap.quickTo(frame, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const imgX = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power3.out' });
      const imgY = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power3.out' });
      const imgS = gsap.quickTo(img, 'scale', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e) => {
        const r = frame.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rotY(nx * 7);
        rotX(-ny * 7);
        imgX(nx * -10);
        imgY(ny * -10);
      };

      const onEnter = () => imgS(1.05);
      const onLeave = () => {
        rotY(0);
        rotX(0);
        imgX(0);
        imgY(0);
        imgS(1);
      };

      frame.addEventListener('mousemove', onMove);
      frame.addEventListener('mouseenter', onEnter);
      frame.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        frame.removeEventListener('mousemove', onMove);
        frame.removeEventListener('mouseenter', onEnter);
        frame.removeEventListener('mouseleave', onLeave);
        gsap.set([frame, img], { clearProps: 'rotationX,rotationY,x,y,scale' });
      });
    });

    page.querySelectorAll('.ex-row').forEach((row) => {
      const arrow = row.querySelector('.ex-row-a');
      const title = row.querySelector('.ex-row-t');
      if (!arrow || !title) return;

      const aX = gsap.quickTo(arrow, 'x', { duration: 0.4, ease: 'power3.out' });
      const tX = gsap.quickTo(title, 'x', { duration: 0.55, ease: 'power3.out' });

      const onMove = (e) => {
        const r = row.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        aX(6 + nx * 5);
        tX(nx * 4);
      };

      const onLeave = () => {
        aX(0);
        tX(0);
      };

      row.addEventListener('mousemove', onMove);
      row.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        row.removeEventListener('mousemove', onMove);
        row.removeEventListener('mouseleave', onLeave);
        gsap.set([arrow, title], { clearProps: 'x' });
      });
    });

    page.querySelectorAll('.ex-cta-link, .ex-quest, .ex-route-btn').forEach((card) => {
      const cRotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      const cRotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });

      const onMove = (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        cRotY(nx * 4);
        cRotX(-ny * 4);
      };

      const onLeave = () => {
        cRotY(0);
        cRotX(0);
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
        gsap.set(card, { clearProps: 'rotationX,rotationY' });
      });
    });

    return () => cleanups.forEach((fn) => fn());
  });

  if (reduce) {
    gsap.set('.ex-anim, .ex-l-in, .ex-row, .ex-metric, .ex-sp, .ex-cta-link, .ex-quest, .ex-quest-list li, .ex-cap, .ex-r2-side, .ex-route-btn, .ex-launch, .ex-launch-k, .ex-launch-t, .ex-launch-note, .ex-launch-btn', {
      opacity: 1,
      clearProps: 'transform'
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());

  let exResize;
  window.addEventListener('resize', () => {
    clearTimeout(exResize);
    exResize = setTimeout(() => ScrollTrigger.refresh(), 220);
  });
})();
