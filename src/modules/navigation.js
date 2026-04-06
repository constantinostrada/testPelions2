/**
 * navigation.js
 *
 * Handles mobile menu toggle, active link highlighting,
 * and sticky-header shadow on scroll.
 */

import { logger } from '../utils/logger.js';

/** @returns {void} */
export function initNavigation() {
  _setupMobileMenu();
  _setupActiveLinks();
  _setupStickyHeader();
  logger.info('Navigation initialised');
}

// ── Mobile menu ────────────────────────────────────────────────

function _setupMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu   = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    _setMenuOpen(!isOpen, toggle, menu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      _setMenuOpen(false, toggle, menu);
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') _setMenuOpen(false, toggle, menu);
  });

  // Close when a menu link is clicked
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => _setMenuOpen(false, toggle, menu));
  });
}

/**
 * @param {boolean}     open
 * @param {HTMLElement} toggle
 * @param {HTMLElement} menu
 */
function _setMenuOpen(open, toggle, menu) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.classList.toggle('is-active', open);
  menu.hidden = !open;
}

// ── Active link highlighting ───────────────────────────────────

function _setupActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;

  const navLinks = document.querySelectorAll('.site-nav__link[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('is-active', href === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );

  sections.forEach((section) => observer.observe(section));
}

// ── Sticky header shadow ───────────────────────────────────────

function _setupStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const update = () => {
    header.classList.toggle('site-header--scrolled', window.scrollY > 8);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}
