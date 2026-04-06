/**
 * featureGrid.js
 *
 * Renders the feature cards into #feature-grid using a data-driven approach.
 */

import { logger } from '../utils/logger.js';

/** @type {Array<{ icon: string, title: string, description: string }>} */
const FEATURES = [
  {
    icon: '⚡',
    title: 'Zero Dependencies',
    description:
      'No frameworks, no build tools required. Pure HTML, CSS, and ES modules — runs directly in modern browsers.',
  },
  {
    icon: '🎨',
    title: 'CSS Custom Properties',
    description:
      'A complete design-token system with light/dark mode, spacing scale, and typography built from CSS variables.',
  },
  {
    icon: '♿',
    title: 'Accessible by Default',
    description:
      'ARIA roles, keyboard navigation, skip links, focus management, and semantic HTML baked in from the start.',
  },
  {
    icon: '📱',
    title: 'Responsive Layout',
    description:
      'Mobile-first grid and flexbox layouts that adapt gracefully from 320 px to 4 K displays.',
  },
  {
    icon: '🔍',
    title: 'SEO Ready',
    description:
      'Semantic markup, Open Graph meta tags, descriptive alt text, and a well-structured heading hierarchy.',
  },
  {
    icon: '🛠️',
    title: 'Developer Experience',
    description:
      'ESLint + Prettier pre-configured, a utility logger, a live-server script, and clear file organisation.',
  },
];

export function initFeatureGrid() {
  const grid = document.getElementById('feature-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  FEATURES.forEach((feature, index) => {
    const li = document.createElement('li');
    li.className = 'feature-card card';
    li.style.setProperty('--delay', `${index * 60}ms`);
    li.innerHTML = `
      <div class="feature-card__icon" aria-hidden="true">${feature.icon}</div>
      <h3 class="feature-card__title">${feature.title}</h3>
      <p  class="feature-card__desc">${feature.description}</p>
    `;
    fragment.appendChild(li);
  });

  grid.appendChild(fragment);

  // Animate cards on scroll
  _observeCards(grid.querySelectorAll('.feature-card'));
  logger.info('Feature grid initialised');
}

/**
 * Adds a fade-in-up animation when each card enters the viewport.
 * @param {NodeListOf<Element>} cards
 */
function _observeCards(cards) {
  if (!('IntersectionObserver' in window)) {
    cards.forEach((c) => c.classList.add('is-visible'));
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
    { threshold: 0.1 },
  );

  cards.forEach((card) => observer.observe(card));
}
