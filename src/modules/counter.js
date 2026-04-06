/**
 * counter.js
 *
 * A self-contained counter component rendered into #counter-root.
 * Demonstrates state management and DOM manipulation without a framework.
 */

import { logger } from '../utils/logger.js';

const MIN       = -10;
const MAX       = 600;
const STEP      = 1;
const LARGE_INC = 600;

export function initCounter() {
  const root = document.getElementById('counter-root');
  if (!root) return;

  const counter = new Counter({ min: MIN, max: MAX, step: STEP });
  counter.mount(root);
  logger.info('Counter initialised');
}

class Counter {
  /**
   * @param {{ min: number, max: number, step: number, initial?: number }} opts
   */
  constructor({ min, max, step, initial = 0 }) {
    this.min   = min;
    this.max   = max;
    this.step  = step;
    this.count = initial;

    // DOM refs (set on mount)
    this._displayEl   = null;
    this._decBtn      = null;
    this._incBtn      = null;
    this._inc600Btn   = null;
    this._resetBtn    = null;
    this._progressEl  = null;
  }

  /** Render and attach to the given container element. */
  mount(container) {
    container.innerHTML = this._template();

    this._displayEl  = container.querySelector('.counter__display');
    this._decBtn     = container.querySelector('[data-action="decrement"]');
    this._incBtn     = container.querySelector('[data-action="increment"]');
    this._inc600Btn  = container.querySelector('[data-action="increment-600"]');
    this._resetBtn   = container.querySelector('[data-action="reset"]');
    this._progressEl = container.querySelector('.counter__progress-fill');

    this._decBtn.addEventListener('click',    () => this._update(this.count - this.step));
    this._incBtn.addEventListener('click',    () => this._update(this.count + this.step));
    this._inc600Btn.addEventListener('click', () => this._update(this.count + LARGE_INC));
    this._resetBtn.addEventListener('click',  () => this._update(0));

    // Keyboard shortcut: +/- keys
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === '+' || e.key === 'ArrowUp')   this._update(this.count + this.step);
      if (e.key === '-' || e.key === 'ArrowDown')  this._update(this.count - this.step);
    });

    this._render();
  }

  /** @private */
  _update(value) {
    this.count = Math.min(this.max, Math.max(this.min, value));
    this._render();
  }

  /** @private */
  _render() {
    if (!this._displayEl) return;

    this._displayEl.textContent = this.count;
    this._displayEl.setAttribute('aria-valuenow', this.count);

    // Colour feedback
    this._displayEl.classList.toggle('counter__display--negative', this.count < 0);
    this._displayEl.classList.toggle('counter__display--positive', this.count > 0);
    this._displayEl.classList.toggle('counter__display--zero',     this.count === 0);

    // Button states
    this._decBtn.disabled    = this.count <= this.min;
    this._incBtn.disabled    = this.count >= this.max;
    this._inc600Btn.disabled = this.count >= this.max;

    // Progress bar (maps [min → max] to [0% → 100%])
    const pct = ((this.count - this.min) / (this.max - this.min)) * 100;
    this._progressEl.style.width = `${pct.toFixed(1)}%`;
    this._progressEl.setAttribute('aria-valuenow', Math.round(pct));
  }

  /** @private */
  _template() {
    return `
      <h3 class="demo-card__title">Counter Component</h3>
      <p class="demo-card__desc">
        Range: ${this.min} – ${this.max}. Use <kbd>+</kbd> / <kbd>-</kbd> keys too.
      </p>

      <div
        class="counter__display counter__display--zero"
        role="status"
        aria-live="polite"
        aria-label="Counter value"
        aria-valuemin="${this.min}"
        aria-valuemax="${this.max}"
        aria-valuenow="0"
      >0</div>

      <div
        class="counter__progress"
        role="progressbar"
        aria-label="Counter progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="50"
      >
        <div class="counter__progress-fill"></div>
      </div>

      <div class="btn-group counter__controls">
        <button class="btn btn--danger  btn--sm" data-action="decrement" aria-label="Decrement">− Dec</button>
        <button class="btn btn--ghost   btn--sm" data-action="reset" aria-label="Reset">Reset</button>
        <button class="btn btn--primary btn--sm" data-action="increment" aria-label="Increment">+ Inc</button>
        <button class="btn btn--success btn--sm" data-action="increment-600" aria-label="Increment by 600">+600</button>
      </div>
    `;
  }
}
