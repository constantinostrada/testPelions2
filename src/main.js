/**
 * main.js — Application entry point
 *
 * Imports and initialises all feature modules after the DOM is ready.
 */

import { App } from './app.js';

const app = new App({
  debug: false,
});

app.init();
