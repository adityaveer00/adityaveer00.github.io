/* ==========================================================================
   ADITYA VEER — Interactive Scroll-Animated Resume & CV
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Sample Project Details (Replace with your actual repos & metrics)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      category: 'Template · NLP / RAG',
      title: 'Document Q&A Assistant (RAG Pipeline)',
      desc:
        'An editable project template showcasing retrieval-augmented generation over technical PDFs. Replace with your own dataset, embedding model, and latency/accuracy numbers.',
      highlights: [
        'Parse and chunk multi-page lecture notes or research papers with overlapping windows.',
        'Generate dense vector embeddings and index them with FAISS for sub-second semantic lookup.',
        'Ground LLM responses with retrieved passage citations to reduce hallucination.',
      ],
      stack: ['Python', 'Sentence-Transformers', 'FAISS', 'FastAPI', 'Prompt Engineering'],
    },
    {
      category: 'Template · Computer Vision',
      title: 'Vision Classification & Grad-CAM Visualizer',
      desc:
        'Transfer-learned convolutional neural network paired with visual interpretability overlays to highlight which image regions influence each predicted class.',
      highlights: [
        'Fine-tune a pretrained ResNet / EfficientNet backbone using PyTorch with augmentation.',
        'Track validation accuracy, precision, recall, and confusion matrices across epochs.',
        'Render interactive Grad-CAM saliency maps through a lightweight Streamlit web app.',
      ],
      stack: ['PyTorch', 'Torchvision', 'OpenCV', 'ResNet', 'Streamlit'],
    },
    {
      category: 'Template · Classical ML',
      title: 'Tabular Predictive Modeling & Benchmarking',
      desc:
        'Structured machine learning workflow comparing linear, tree-based, and boosted ensemble models on real-world tabular datasets.',
      highlights: [
        'Build leak-free preprocessing pipelines for imputation, scaling, and categorical encoding.',
        'Evaluate Logistic Regression, Random Forest, and XGBoost with stratified k-fold CV.',
        'Explain feature attribution with SHAP summary plots and error distribution analysis.',
      ],
      stack: ['Python', 'Scikit-learn', 'Pandas', 'SHAP', 'Jupyter'],
    },
    {
      category: 'Template · Deep Learning',
      title: 'Text Sentiment & Topic Explorer',
      desc:
        'End-to-end NLP experiment contrasting classical TF-IDF baselines against a fine-tuned lightweight transformer architecture.',
      highlights: [
        'Clean and tokenize noisy user text while analyzing class imbalance effects.',
        'Benchmark macro F1-score between baseline classifiers and transformer embeddings.',
        'Visualize misclassified samples and confidence calibration curves.',
      ],
      stack: ['Hugging Face', 'Transformers', 'PyTorch', 'Matplotlib'],
    },
  ];

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ------------------------------------------------------------------------
     1. Hero Load Animation
     ------------------------------------------------------------------------ */
  requestAnimationFrame(() => {
    document.body.classList.add('is-loaded');
  });

  /* ------------------------------------------------------------------------
     2. Subtle Neural Mesh Canvas (Minimalist Slate/Blue on White)
     ------------------------------------------------------------------------ */
  function initNeuralCanvas() {
    const canvas = document.getElementById('neuralCanvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(24, Math.min(54, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1.0,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 140;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const dxM = a.x - mouse.x;
        const dyM = a.y - mouse.y;
        const distM = Math.hypot(dxM, dyM);
        if (distM < 130 && distM > 0.1) {
          a.x += (dxM / distM) * 0.45;
          a.y += (dyM / distM) * 0.45;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 10, 12, 0.22)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.11;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = distM < 170 ? `rgba(37, 99, 235, ${alpha * 1.8})` : `rgba(10, 10, 12, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    resize();
    tick();

    window.addEventListener('resize', resize, { passive: true });
    canvas.parentElement.addEventListener(
      'mousemove',
      (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      },
      { passive: true }
    );
    canvas.parentElement.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        tick();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll-Reveal Observer + Stagger Indexing + Skill Bar Fills
     ------------------------------------------------------------------------ */
  function assignStaggers() {
    document.querySelectorAll('.stagger-group').forEach((group) => {
      group.querySelectorAll('.reveal').forEach((el, idx) => {
        el.style.setProperty('--stagger', `${idx * 85}ms`);
      });
    });
  }

  function initRevealObserver() {
    assignStaggers();
    const reveals = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      document.querySelectorAll('.skill-bar').forEach((bar) => {
        const fill = bar.querySelector('.skill-bar__fill');
        if (fill) fill.style.width = `${bar.dataset.level || 75}%`;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('.skill-bar').forEach((bar, i) => {
              const fill = bar.querySelector('.skill-bar__fill');
              if (fill) {
                setTimeout(() => {
                  fill.style.width = `${bar.dataset.level || 75}%`;
                }, i * 110);
              }
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Scroll-Linked Header, Progress Bar, Parallax & Timeline Draw
     ------------------------------------------------------------------------ */
  function initScrollMechanics() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgressBar');
    const parallaxItems = document.querySelectorAll('[data-parallax]');
    const timelines = document.querySelectorAll('[data-timeline]');
    const marqueeTrack = document.getElementById('marqueeTrack');

    let lastScrollY = window.scrollY;
    let marqueeOffset = 0;
    let scrollVelocity = 0;
    let ticking = false;

    function updateOnScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) header.classList.toggle('is-scrolled', scrollY > 18);

      // Subtle hero parallax (avoid overriding CSS entrance transforms at top)
      if (!prefersReducedMotion) {
        parallaxItems.forEach((el) => {
          const factor = parseFloat(el.dataset.parallax || '0');
          if (scrollY <= 2) {
            el.style.transform = '';
          } else if (scrollY < window.innerHeight * 1.2) {
            const y = scrollY * factor;
            el.style.transform = `translate3d(0, ${-y}px, 0)`;
          }
        });
      }

      // Draw vertical timeline fill in sync with scroll
      const vh = window.innerHeight;
      timelines.forEach((tl) => {
        const fill = tl.querySelector('.timeline__fill');
        if (!fill) return;
        const rect = tl.getBoundingClientRect();
        const triggerY = vh * 0.78;
        const total = Math.max(1, rect.height);
        const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / total));
        fill.style.transform = `scaleY(${prefersReducedMotion ? 1 : progress})`;
      });

      scrollVelocity += (scrollY - lastScrollY) * 0.14;
      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateOnScroll, { passive: true });
    updateOnScroll();

    // Smooth marquee loop that responds slightly to scroll velocity
    if (marqueeTrack && !prefersReducedMotion) {
      function animateMarquee() {
        const halfWidth = marqueeTrack.scrollWidth / 2 || 1;
        scrollVelocity *= 0.92;
        marqueeOffset -= 0.55 + Math.max(-4, Math.min(4, scrollVelocity * 0.25));
        if (Math.abs(marqueeOffset) >= halfWidth) marqueeOffset = 0;
        if (marqueeOffset > 0) marqueeOffset = -halfWidth;
        marqueeTrack.style.transform = `translate3d(${marqueeOffset}px, 0, 0)`;
        requestAnimationFrame(animateMarquee);
      }
      requestAnimationFrame(animateMarquee);
    }
  }

  /* ------------------------------------------------------------------------
     5. Side Chapter Rail Active Indicator
     ------------------------------------------------------------------------ */
  function initChapterRail() {
    const sections = document.querySelectorAll('section[data-observe]');
    const navItems = document.querySelectorAll('.chapter-rail__item');
    if (!sections.length || !navItems.length || !('IntersectionObserver' in window)) return;

    const map = new Map();
    navItems.forEach((link) => map.set(link.dataset.section, link));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navItems.forEach((l) => l.classList.remove('is-active'));
            const active = map.get(id);
            if (active) active.classList.add('is-active');
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     6. Resume vs. Full CV Switcher
     ------------------------------------------------------------------------ */
  function initViewSwitch() {
    const root = document.documentElement;
    const buttons = document.querySelectorAll('[data-set-view]');
    const docMeta = document.querySelector('[data-field="docType"]');

    function setView(view, silent = false) {
      root.setAttribute('data-view', view);
      buttons.forEach((btn) => {
        const active = btn.dataset.setView === view;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      if (docMeta) {
        docMeta.textContent =
          view === 'cv' ? 'FULL CURRICULUM VITAE · 2026' : 'CONCISE RESUME · 2026';
      }
      // Keep chapter rail & section numbers sequential for active mode
      let visibleIdx = 1;
      document.querySelectorAll('.chapter-rail__item').forEach((item) => {
        if (view === 'resume' && item.classList.contains('cv-only')) return;
        const num = String(visibleIdx).padStart(2, '0');
        const numEl = item.querySelector('.chapter-rail__num');
        if (numEl) numEl.textContent = num;
        const sec = document.getElementById(item.dataset.section);
        const secIdx = sec?.querySelector('.section-index');
        if (secIdx) {
          const suffix = secIdx.textContent.split('/').slice(1).join('/');
          secIdx.textContent = `${num} /${suffix}`;
        }
        visibleIdx++;
      });

      // Make sure newly visible CV sections get revealed smoothly
      if (view === 'cv') {
        document.querySelectorAll('.cv-only .reveal').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
            el.classList.add('is-visible');
          }
        });
      }
      if (!silent) {
        showToast(view === 'cv' ? 'Switched to Full Academic CV view' : 'Switched to concise Resume view');
      }
    }

    setView('resume', true);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.setView));
    });
  }

  /* ------------------------------------------------------------------------
     7. Project Detail Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('closeProjectModal');
    const titleEl = document.getElementById('modalTitle');
    const catEl = document.getElementById('modalCategory');
    const descEl = document.getElementById('modalDesc');
    const listEl = document.getElementById('modalHighlights');
    const stackEl = document.getElementById('modalStack');

    function open(idx) {
      const p = PROJECTS[idx];
      if (!p || !modal) return;
      catEl.textContent = p.category;
      titleEl.textContent = p.title;
      descEl.textContent = p.desc;
      listEl.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
      stackEl.innerHTML = p.stack.map((s) => `<span class="chip chip--subtle">${s}</span>`).join('');
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-card[data-project]').forEach((card) => {
      const idx = Number(card.dataset.project);
      card.addEventListener('click', () => open(idx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(idx);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  /* ------------------------------------------------------------------------
     8. Utility Actions (Print PDF, Copy Email)
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        // Ensure every reveal section & skill bar is visible before printing
        document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        document.querySelectorAll('.skill-bar').forEach((bar) => {
          const fill = bar.querySelector('.skill-bar__fill');
          if (fill) fill.style.width = `${bar.dataset.level || 75}%`;
        });
        setTimeout(() => window.print(), 80);
      });
    }

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const clean = (document.querySelector('[data-field="contactEmail"]')?.textContent || 'adityaveer0607@gmail.com').trim();
        try {
          await navigator.clipboard.writeText(clean);
          showToast(`Copied: ${clean}`);
        } catch (_) {
          showToast('Select the email to copy');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initNeuralCanvas();
  initRevealObserver();
  initScrollMechanics();
  initChapterRail();
  initViewSwitch();
  initProjectModal();
  initUtilities();
})();
