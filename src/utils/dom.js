/**
 * dom.js
 *
 * Lightweight DOM helpers used across modules.
 */

/**
 * Shorthand for document.querySelector with type assertion.
 *
 * @template {Element} T
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {T | null}
 */
export function qs(selector, root = document) {
  return /** @type {T | null} */ (root.querySelector(selector));
}

/**
 * Shorthand for document.querySelectorAll, returns an Array.
 *
 * @template {Element} T
 * @param {string} selector
 * @param {ParentNode} [root=document]
 * @returns {T[]}
 */
export function qsAll(selector, root = document) {
  return /** @type {T[]} */ ([...root.querySelectorAll(selector)]);
}

/**
 * Creates an element with optional class names and attributes.
 *
 * @param {string} tag
 * @param {{ className?: string, attrs?: Record<string,string>, html?: string }} [opts]
 * @returns {HTMLElement}
 */
export function createElement(tag, opts = {}) {
  const el = document.createElement(tag);
  if (opts.className) el.className = opts.className;
  if (opts.attrs) {
    Object.entries(opts.attrs).forEach(([k, v]) => el.setAttribute(k, v));
  }
  if (opts.html !== undefined) el.innerHTML = opts.html;
  return el;
}

/**
 * Delegates an event on a parent element to matching children.
 *
 * @param {HTMLElement} parent
 * @param {string}      eventType
 * @param {string}      selector
 * @param {(e: Event, target: HTMLElement) => void} handler
 */
export function delegate(parent, eventType, selector, handler) {
  parent.addEventListener(eventType, (e) => {
    const target = /** @type {HTMLElement} */ (e.target);
    const match  = target.closest(selector);
    if (match && parent.contains(match)) {
      handler(e, /** @type {HTMLElement} */ (match));
    }
  });
}

/**
 * Traps focus within a container element (for modals / menus).
 *
 * @param {HTMLElement} container
 * @returns {() => void} cleanup function
 */
export function trapFocus(container) {
  const focusable = /** @type {HTMLElement[]} */ ([
    ...container.querySelectorAll(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ]);

  if (!focusable.length) return () => {};

  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  function onKeyDown(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  container.addEventListener('keydown', onKeyDown);
  first.focus();

  return () => container.removeEventListener('keydown', onKeyDown);
}
