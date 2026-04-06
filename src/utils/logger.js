/**
 * logger.js
 *
 * A thin wrapper around console that can be toggled on/off.
 * In production builds (debug: false) only warnings and errors are emitted.
 */

const PREFIX = '[testPelions]';

let _enabled = false;

export const logger = {
  /** @param {boolean} enabled */
  setEnabled(enabled) {
    _enabled = enabled;
  },

  /** @param {...unknown} args */
  info(...args) {
    if (_enabled) console.info(PREFIX, ...args);
  },

  /** @param {...unknown} args */
  warn(...args) {
    console.warn(PREFIX, ...args);
  },

  /** @param {...unknown} args */
  error(...args) {
    console.error(PREFIX, ...args);
  },

  /** @param {string} label  @param {...unknown} args */
  group(label, ...args) {
    if (_enabled) console.group(`${PREFIX} ${label}`, ...args);
  },

  groupEnd() {
    if (_enabled) console.groupEnd();
  },
};
