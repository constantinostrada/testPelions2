/**
 * app.js — Root application class
 *
 * Orchestrates module initialisation and global state.
 */

import { initNavigation }   from './modules/navigation.js';
import { initCounter }      from './modules/counter.js';
import { initFeatureGrid }  from './modules/featureGrid.js';
import { initToasts }       from './modules/toast.js';
import { initFooter }       from './modules/footer.js';
import { logger }           from './utils/logger.js';

export class App {
  /** @param {{ debug?: boolean }} options */
  constructor(options = {}) {
    this.debug   = options.debug ?? false;
    this._booted = false;
  }

  /**
   * Initialise the application.
   * Safe to call multiple times — subsequent calls are no-ops.
   */
  init() {
    if (this._booted) return;
    this._booted = true;

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this._bootstrap());
    } else {
      this._bootstrap();
    }
  }

  /** @private */
  _bootstrap() {
    logger.setEnabled(this.debug);
    logger.info('App bootstrapping…');

    try {
      initNavigation();
      initCounter();
      initFeatureGrid();
      initToasts();
      initFooter();

      logger.info('App ready ✓');
    } catch (err) {
      console.error('[App] Failed to initialise:', err);
    }
  }
}
