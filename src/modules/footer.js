/**
 * footer.js
 *
 * Injects the current year into the footer copyright notice.
 */

import { logger } from '../utils/logger.js';

export function initFooter() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
  logger.info('Footer initialised');
}
