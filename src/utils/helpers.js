/**
 * helpers.js
 *
 * General-purpose utility functions.
 */

/**
 * Debounce — delays invoking `fn` until after `wait` ms have elapsed
 * since the last call.
 *
 * @template {(...args: unknown[]) => unknown} T
 * @param {T} fn
 * @param {number} wait
 * @returns {(...args: Parameters<T>) => void}
 */
export function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

/**
 * Throttle — invokes `fn` at most once every `limit` ms.
 *
 * @template {(...args: unknown[]) => unknown} T
 * @param {T} fn
 * @param {number} limit
 * @returns {(...args: Parameters<T>) => void}
 */
export function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => { inThrottle = false; }, limit);
    }
  };
}

/**
 * Clamps `value` between `min` and `max`.
 *
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Linear interpolation between `a` and `b` by factor `t` (0–1).
 *
 * @param {number} a
 * @param {number} b
 * @param {number} t
 * @returns {number}
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Generates a random string id of the given length.
 *
 * @param {number} [length=8]
 * @returns {string}
 */
export function uid(length = 8) {
  return Math.random().toString(36).slice(2, 2 + length);
}

/**
 * Formats a number with thousand separators.
 *
 * @param {number} n
 * @param {string} [locale='en-US']
 * @returns {string}
 */
export function formatNumber(n, locale = 'en-US') {
  return new Intl.NumberFormat(locale).format(n);
}

/**
 * Deep-clones a JSON-serialisable value.
 *
 * @template T
 * @param {T} value
 * @returns {T}
 */
export function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * Returns a promise that resolves after `ms` milliseconds.
 *
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
