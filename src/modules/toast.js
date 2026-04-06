/**
 * toast.js
 *
 * Lightweight toast / notification system.
 * Usage (from any module):
 *
 *   import { toast } from './toast.js';
 *   toast.success('Saved!');
 *   toast.error('Something went wrong.', { duration: 6000 });
 */

import { logger } from '../utils/logger.js';

const DURATION_MS  = 4000;
const ANIMATE_MS   = 300;
const MAX_TOASTS   = 5;

/** @type {HTMLElement | null} */
let _container = null;

/** @type {Map<string, { el: HTMLElement, timer: number }>} */
const _active = new Map();

// ── Public API ─────────────────────────────────────────────────

export const toast = {
  /** @param {string} msg  @param {ToastOptions} [opts] */
  success: (msg, opts) => _show(msg, 'success', opts),
  /** @param {string} msg  @param {ToastOptions} [opts] */
  error:   (msg, opts) => _show(msg, 'error',   opts),
  /** @param {string} msg  @param {ToastOptions} [opts] */
  warning: (msg, opts) => _show(msg, 'warning', opts),
  /** @param {string} msg  @param {ToastOptions} [opts] */
  info:    (msg, opts) => _show(msg, 'info',    opts),
};

// ── Initialisation ─────────────────────────────────────────────

export function initToasts() {
  _container = document.getElementById('toast-container');
  if (!_container) {
    logger.warn('Toast container (#toast-container) not found in DOM');
    return;
  }

  // Demo buttons
  document.querySelectorAll('[data-toast]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.toast;
      const messages = {
        success: 'Operation completed successfully!',
        warning: 'Heads up — something needs your attention.',
        error:   'An error occurred. Please try again.',
        info:    'Here is some useful information for you.',
      };
      toast[type]?.(messages[type] ?? 'Notification');
    });
  });

  logger.info('Toasts initialised');
}

// ── Internal ───────────────────────────────────────────────────

const ICONS = {
  success: '✓',
  error:   '✕',
  warning: '⚠',
  info:    'ℹ',
};

/**
 * @typedef {{ duration?: number, id?: string }} ToastOptions
 *
 * @param {string}       message
 * @param {'success'|'error'|'warning'|'info'} type
 * @param {ToastOptions} [opts]
 */
function _show(message, type, opts = {}) {
  if (!_container) return;

  const id       = opts.id ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const duration = opts.duration ?? DURATION_MS;

  // Dismiss existing toast with same id
  if (_active.has(id)) _dismiss(id);

  // Enforce max visible toasts
  if (_active.size >= MAX_TOASTS) {
    const oldest = _active.keys().next().value;
    _dismiss(oldest);
  }

  const el = document.createElement('div');
  el.className    = `toast toast--${type}`;
  el.setAttribute('role', 'alert');
  el.setAttribute('aria-live', 'assertive');
  el.dataset.id   = id;

  el.innerHTML = `
    <span class="toast__icon" aria-hidden="true">${ICONS[type]}</span>
    <span class="toast__message">${_escape(message)}</span>
    <button class="toast__close" aria-label="Dismiss notification">×</button>
  `;

  el.querySelector('.toast__close').addEventListener('click', () => _dismiss(id));

  _container.appendChild(el);

  // Trigger animation frame so CSS transition fires
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('toast--visible')));

  const timer = window.setTimeout(() => _dismiss(id), duration);
  _active.set(id, { el, timer });
}

/** @param {string} id */
function _dismiss(id) {
  const entry = _active.get(id);
  if (!entry) return;

  clearTimeout(entry.timer);
  entry.el.classList.remove('toast--visible');

  setTimeout(() => {
    entry.el.remove();
    _active.delete(id);
  }, ANIMATE_MS);
}

/** Prevent XSS when inserting user-controlled text */
function _escape(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
