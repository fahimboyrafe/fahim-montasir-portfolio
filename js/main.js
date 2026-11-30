(() => {
  const config = window.FAHIM_SITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 1. Preloader & Hero Stagger Entrance
  // ---------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const heroReveals = document.querySelectorAll('.reveal-hero');

  function finishPreloader() {
    if (preloader) preloader.classList.add('is-done');
    heroReveals.forEach((el, idx) => {
      el.style.transitionDelay = prefersReducedMotion ? '0ms' : `${idx * 70}ms`;
      el.classList.add('is-visible');
    });
  }

  requestAnimationFrame(() => finishPreloader());

  // ---------------------------------------------------------------------------
  // 2. Toast helper for unconfigured editable placeholders
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById('site-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  // ---------------------------------------------------------------------------
  // 3. Apply Editable Profile Photo, WhatsApp & Social Config
  // ---------------------------------------------------------------------------
  const portraitFrame = document.getElementById('portrait-frame');
  const portraitPlaceholder = document.getElementById('portrait-placeholder');
  if (portraitFrame && config.profile && config.profile.portraitImage) {
    const img = document.createElement('img');
    img.src = config.profile.portraitImage;
    img.alt = `${config.profile.name || 'Fahim Montasir'} portrait`;
    img.loading = 'lazy';
    img.onload = () => {
      if (portraitPlaceholder) portraitPlaceholder.remove();
    };
    portraitFrame.appendChild(img);
  }

  const socialEntries = config.socials || {};
  document.querySelectorAll('[data-social]').forEach((anchor) => {
    const key = anchor.getAttribute('data-social');
    const item = socialEntries[key];
    if (!item) return;

    const targetHref = key === 'email'
      ? (item.address ? `mailto:${item.address}` : '')
      : (item.url || '');

    const subEl = document.querySelector(`[data-social-sub="${key}"]`);
    if (targetHref) {
      anchor.setAttribute('href', targetHref);
      if (key !== 'email') {
        anchor.setAttribute('target', '_blank');
        anchor.setAttribute('rel', 'noopener noreferrer');
      }
      if (subEl) {
        subEl.textContent = key === 'email' ? item.address : targetHref.replace(/^https?:\/\//, '');
      }
    } else {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(item.placeholderHint || `Add your ${item.label} link in js/site-config.js`);
      });
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Hero Rotating Sub-phrase (Subtle Typewriter feel)
  // ---------------------------------------------------------------------------
  const rotatingEl = document.getElementById('hero-rotating-text');
  const phrases = [
    'I build them.',
    'I engineer them.',
    'I ship them with AI.',
  ];
  if (rotatingEl && !prefersReducedMotion) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    const tickPhrase = () => {
      const target = phrases[phraseIdx];
      if (deleting) {
        charIdx--;
        rotatingEl.textContent = target.slice(0, Math.max(0, charIdx));
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tickPhrase, 260);
          return;
        }
        setTimeout(tickPhrase, 42);
      } else {
        charIdx++;
        rotatingEl.textContent = target.slice(0, charIdx);
        if (charIdx >= target.length) {
          deleting = true;
          setTimeout(tickPhrase, 2200);
          return;
        }
        setTimeout(tickPhrase, 58);
      }
    };
    setTimeout(tickPhrase, 2400);
  }

  // ---------------------------------------------------------------------------
  // 5. Interactive Hero 3D Orbital / Engineering Vector Canvas
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('hero-orbital-canvas');
  const coordsEl = document.getElementById('orbital-coords');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const nodes = [];
    const rings = [92, 136, 174];
    for (let i = 0; i < 24; i++) {
      nodes.push({
        angle: (Math.PI * 2 * i) / 24,
        radius: rings[i % rings.length],
        speed: (0.002 + (i % 4) * 0.0008) * (i % 2 === 0 ? 1 : -1),
        tilt: 0.36 + (i % 3) * 0.16,
        size: i % 5 === 0 ? 3.2 : 2,
        accent: i % 3 === 0 ? '#8B5CF6' : '#38BDF8',
      });
    }

    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let animId = null;

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    canvas.parentElement.addEventListener('pointermove', (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (coordsEl) {
        coordsEl.textContent = `X: ${(pointerX * 48).toFixed(2)} · Y: ${(pointerY * 48).toFixed(2)}`;
      }
    });

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2 + pointerX * 10;
      const cy = height / 2 + pointerY * 10;
      const scale = Math.min(width, height) / 440;

      // Crosshair axes
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 190 * scale, cy);
      ctx.lineTo(cx + 190 * scale, cy);
      ctx.moveTo(cx, cy - 190 * scale);
      ctx.lineTo(cx, cy + 190 * scale);
      ctx.stroke();

      // Elliptical orbital rings
      rings.forEach((r, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(idx * 0.45 + pointerX * 0.12);
        ctx.strokeStyle = idx === 1 ? 'rgba(139,92,246,0.22)' : 'rgba(56,189,248,0.18)';
        ctx.beginPath();
        ctx.ellipse(0, 0, r * scale, r * scale * (0.46 + idx * 0.14), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Nodes & connectors
      const projected = nodes.map((n, idx) => {
        if (!prefersReducedMotion) n.angle += n.speed;
        const ringIdx = idx % rings.length;
        const rot = ringIdx * 0.45 + pointerX * 0.12;
        const rx = n.radius * scale;
        const ry = rx * (0.46 + ringIdx * 0.14);
        const lx = Math.cos(n.angle) * rx;
        const ly = Math.sin(n.angle) * ry;
        const px = cx + lx * Math.cos(rot) - ly * Math.sin(rot);
        const py = cy + lx * Math.sin(rot) + ly * Math.cos(rot);
        return { px, py, size: n.size, accent: n.accent };
      });

      projected.forEach((p, idx) => {
        if (idx % 3 === 0) {
          ctx.strokeStyle = 'rgba(56,189,248,0.14)';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(p.px, p.py);
          ctx.stroke();
        }
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Central core
      ctx.fillStyle = '#0A0D14';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 18 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(cx, cy, 4 * scale, 0, Math.PI * 2);
      ctx.fill();

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !prefersReducedMotion && !animId) {
        animId = requestAnimationFrame(drawFrame);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 6. Header Scroll State, Active Section & Subtle Parallax
  // ---------------------------------------------------------------------------
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = document.querySelectorAll('section[data-section]');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('data-section');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((s) => sectionObserver.observe(s));

    const revealElements = Array.from(document.querySelectorAll('.reveal'));
    const revealVisibleNow = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealElements.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          el.classList.add('is-visible');
        }
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
    revealVisibleNow();
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
    window.addEventListener('hashchange', revealVisibleNow);
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  if (!prefersReducedMotion) {
    const parallaxEl = document.querySelector('[data-parallax]');
    if (parallaxEl) {
      window.addEventListener(
        'scroll',
        () => {
          const factor = parseFloat(parallaxEl.getAttribute('data-parallax') || '0.06');
          const offset = Math.min(window.scrollY * factor, 32);
          parallaxEl.style.transform = `translate3d(0, ${offset}px, 0)`;
        },
        { passive: true }
      );
    }
  }

  // ---------------------------------------------------------------------------
  // 7. Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer && !mobileDrawer.classList.contains('is-open');
      setDrawerOpen(Boolean(open));
    });
  }

  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  // ---------------------------------------------------------------------------
  // 8. Selected Work (Projects) Rendering, Filtering & Modal Preview
  // ---------------------------------------------------------------------------
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalOverview = document.getElementById('modal-overview');
  const modalStack = document.getElementById('modal-stack');
  const modalActions = document.getElementById('modal-actions');

  const projects = Array.isArray(config.projects) ? config.projects : [];

  function openProjectModal(project) {
    if (!modal) return;
    modalCategory.textContent = `${project.category} · ${project.indexLabel || ''}`.trim();
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalTitle.textContent = project.title;
    modalOverview.textContent = project.overview || project.shortDescription;
    modalStack.innerHTML = '';
    (project.stack || []).forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'stack-tag';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalActions.innerHTML = '';
    if (project.liveUrl) {
      const live = document.createElement('a');
      live.href = project.liveUrl;
      live.target = '_blank';
      live.rel = 'noopener noreferrer';
      live.className = 'btn btn-primary';
      live.textContent = 'View Project ↗';
      modalActions.appendChild(live);
    }
    if (project.githubUrl) {
      const gh = document.createElement('a');
      gh.href = project.githubUrl;
      gh.target = '_blank';
      gh.rel = 'noopener noreferrer';
      gh.className = 'btn btn-secondary';
      gh.textContent = 'GitHub Source ↗';
      modalActions.appendChild(gh);
    }
    if (!project.liveUrl && !project.githubUrl) {
      const note = document.createElement('p');
      note.className = 'mono-note';
      note.textContent = 'Editable template entry — add liveUrl and githubUrl inside js/site-config.js when ready.';
      modalActions.appendChild(note);
    }

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  function renderProjects(activeFilter = 'All') {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';
    const filtered = activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

    filtered.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'project-card glass-panel';

      const media = document.createElement('div');
      media.className = 'project-card__media';
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.title;
      img.loading = 'lazy';
      media.appendChild(img);

      const badge = document.createElement('span');
      badge.className = 'project-badge';
      badge.textContent = project.isPlaceholder ? `${project.category} · Editable` : project.category;
      media.appendChild(badge);

      const body = document.createElement('div');
      body.className = 'project-card__body';

      const meta = document.createElement('div');
      meta.className = 'project-card__meta';
      const label = document.createElement('span');
      label.className = 'mono-micro mono-micro--accent';
      label.textContent = project.indexLabel || project.category;
      meta.appendChild(label);

      const title = document.createElement('h3');
      title.className = 'project-card__title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-card__desc';
      desc.textContent = project.shortDescription;

      const stack = document.createElement('div');
      stack.className = 'project-stack';
      (project.stack || []).forEach((item) => {
        const tag = document.createElement('span');
        tag.className = 'stack-tag';
        tag.textContent = item;
        stack.appendChild(tag);
      });

      const actions = document.createElement('div');
      actions.className = 'project-card__actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'project-link-btn';
      viewBtn.textContent = 'View Project ↗';
      viewBtn.addEventListener('click', () => {
        if (project.liveUrl) {
          window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
        } else {
          openProjectModal(project);
        }
      });

      const ghBtn = document.createElement('button');
      ghBtn.type = 'button';
      ghBtn.className = 'project-link-btn';
      ghBtn.textContent = 'GitHub ↗';
      ghBtn.addEventListener('click', () => {
        if (project.githubUrl) {
          window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
        } else {
          showToast('Add githubUrl for this project inside js/site-config.js');
        }
      });

      actions.appendChild(viewBtn);
      actions.appendChild(ghBtn);

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(stack);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      projectsGrid.appendChild(card);
    });
  }

  renderProjects('All');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'All';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProjects(filter);
    });
  });

  // ---------------------------------------------------------------------------
  // 9. Engineering Mindset Interactive Nodes
  // ---------------------------------------------------------------------------
  const mindsetDetails = {
    software: {
      label: 'ACTIVE FOCUS // SOFTWARE',
      text: 'Architecting clean applications, responsive interfaces, and structured backends built for clarity and maintainability.',
    },
    ai: {
      label: 'ACTIVE FOCUS // ARTIFICIAL INTELLIGENCE',
      text: 'Applying AI coding tools, prompt engineering, and automation to accelerate exploration and build smarter digital workflows.',
    },
    engineering: {
      label: 'ACTIVE FOCUS // ENGINEERING',
      text: 'Understanding how systems connect beneath the surface—from API contracts and databases to cloud edge infrastructure.',
    },
    innovation: {
      label: 'ACTIVE FOCUS // INNOVATION',
      text: 'Asking "What if?", testing prototypes rapidly, and transforming curiosity into practical tools people can use.',
    },
  };

  const pillarButtons = document.querySelectorAll('.pillar-btn');
  const diagramNodes = document.querySelectorAll('.diagram-node');
  const diagramEdges = document.querySelectorAll('.diagram-edge');
  const mindsetReadout = document.getElementById('mindset-readout');

  function activatePillar(key) {
    const info = mindsetDetails[key];
    if (!info) return;

    pillarButtons.forEach((btn) => btn.classList.toggle('is-active', btn.getAttribute('data-pillar') === key));
    diagramNodes.forEach((node) => node.classList.toggle('is-active', node.getAttribute('data-node') === key));
    diagramEdges.forEach((edge) => edge.classList.toggle('is-active', edge.getAttribute('data-edge') === key));

    if (mindsetReadout) {
      mindsetReadout.innerHTML = `<span class="mono-micro mono-micro--accent">${info.label}</span><p>${info.text}</p>`;
    }
  }

  pillarButtons.forEach((btn) => {
    btn.addEventListener('click', () => activatePillar(btn.getAttribute('data-pillar')));
  });
  diagramNodes.forEach((node) => {
    node.addEventListener('click', () => activatePillar(node.getAttribute('data-node')));
  });
  activatePillar('software');

  // ---------------------------------------------------------------------------
  // 10. Back to Top
  // ---------------------------------------------------------------------------
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
})();
