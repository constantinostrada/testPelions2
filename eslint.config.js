// eslint.config.js — Flat config (ESLint v9+)
import js      from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion:   2024,
      sourceType:    'module',
      globals: {
        ...globals.browser,
        ...globals.es2024,
      },
    },
    rules: {
      // ── Possible errors ──────────────────────────────────────────────
      'no-console':               ['warn', { allow: ['warn', 'error', 'info', 'group', 'groupEnd'] }],
      'no-debugger':              'error',
      'no-duplicate-imports':     'error',
      'no-promise-executor-return': 'error',
      'no-template-curly-in-string': 'warn',

      // ── Best practices ───────────────────────────────────────────────
      'curly':                    ['error', 'all'],
      'default-case':             'warn',
      'dot-notation':             'error',
      'eqeqeq':                   ['error', 'always', { null: 'ignore' }],
      'no-alert':                 'warn',
      'no-else-return':           'warn',
      'no-empty-function':        'warn',
      'no-eval':                  'error',
      'no-implicit-globals':      'error',
      'no-lone-blocks':           'error',
      'no-multi-spaces':          'error',
      'no-return-assign':         'error',
      'no-self-compare':          'error',
      'no-sequences':             'error',
      'no-throw-literal':         'error',
      'no-useless-concat':        'error',
      'no-useless-return':        'warn',
      'prefer-const':             'error',
      'prefer-template':          'error',
      'radix':                    'error',
      'yoda':                     'error',

      // ── Style ────────────────────────────────────────────────────────
      'no-var':                   'error',
      'object-shorthand':         'warn',
      'prefer-arrow-callback':    'warn',
      'prefer-destructuring':     ['warn', { array: false, object: true }],
    },
  },
  {
    // Ignore build artifacts and config files
    ignores: ['dist/**', 'node_modules/**'],
  },
];
