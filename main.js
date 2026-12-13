/**
 * EESS Team — Minimalist UI Interactions & Entrance Motion
 */
(function () {
  'use strict';

  function initFadeUp() {
    const elements = document.querySelectorAll('.fade-up');
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -20px 0px',
      }
    );

    requestAnimationFrame(() => {
      elements.forEach((el) => observer.observe(el));
    });
  }

  function initClientDownload() {
    const downloadBtn = document.getElementById('download-win-x64');
    const feedbackEl = document.getElementById('download-feedback');
    if (!downloadBtn || !feedbackEl) return;

    downloadBtn.addEventListener('click', () => {
      const version = downloadBtn.getAttribute('data-version') || 'v1.0.0';
      const customUrl = downloadBtn.getAttribute('data-download-url');

      if (customUrl) {
        feedbackEl.textContent = `EESS Client ${version} (Windows x64) indiriliyor...`;
        feedbackEl.classList.add('is-shown');
        window.location.href = customUrl;
        return;
      }

      feedbackEl.textContent = `EESS Client ${version} (Windows x64) kurulum dosyası çok yakında burada indirmeye açılacaktır.`;
      feedbackEl.classList.add('is-shown');
    });
  }

  function initOsTabs() {
    const tabs = document.querySelectorAll('.os-tab[data-os]');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetOs = tab.getAttribute('data-os');

        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        document.querySelectorAll('.os-panel').forEach((panel) => {
          const isTarget = panel.id === `panel-${targetOs}`;
          panel.classList.toggle('is-active', isTarget);
          panel.hidden = !isTarget;
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initFadeUp();
    initOsTabs();
    initClientDownload();
  });
})();
