/**
 * counter.js
 *
 * A self-contained counter component rendered into #counter-root.
 * Demonstrates simple state management and DOM manipulation.
 */

import { logger } from '../utils/logger.js';

const STEP = 1;

export function initCounter() {
  const root = document.getElementById('counter-root');
  if (!root) return;

  const counter = new Counter({ step: STEP });
  counter.mount(root);
  logger.info('Counter initialised');
}

class Counter {
  /**
   * @param {{ step: number, initial?: number }} opts
   */
  constructor({ step, initial = 0 }) {
    this.step = step;
    this.count = initial;

    // DOM refs (set on mount)
    this._displayEl = null;
    this._decBtn = null;
    this._incBtn = null;
  }

  /** Render and attach to the given container element. */
  mount(container) {
    container.innerHTML = this._template();

    this._displayEl = container.querySelector('.counter__display');
    this._decBtn = container.querySelector('[data-action="decrement"]');
    this._incBtn = container.querySelector('[data-action="increment"]');

    this._decBtn.addEventListener('click', () => this._update(this.count - this.step));
    this._incBtn.addEventListener('click', () => this._update(this.count + this.step));

    this._render();
  }

  /** @private */
  _update(value) {
    this.count = value;
    this._render();
  }

  /** @private */
  _render() {
    if (!this._displayEl) return;

    this._displayEl.textContent = this.count;
    this._displayEl.setAttribute('aria-label', `Counter value: ${this.count}`);

    this._displayEl.classList.toggle('counter__display--negative', this.count < 0);
    this._displayEl.classList.toggle('counter__display--positive', this.count > 0);
    this._displayEl.classList.toggle('counter__display--zero', this.count === 0);
  }

  /** @private */
  _template() {
    return `
      <h3 class="demo-card__title">Counter</h3>
      <p class="demo-card__desc">Use the buttons below to decrement or increment the counter by 1.</p>

      <div class="counter__display counter__display--zero" role="status" aria-live="polite" aria-label="Counter value: 0">0</div>

      <div class="btn-group counter__controls">
        <button class="btn btn--danger btn--sm" data-action="decrement" aria-label="Decrement by 1">− 1</button>
        <button class="btn btn--primary btn--sm" data-action="increment" aria-label="Increment by 1">+ 1</button>
      </div>
    `;
  }
}
