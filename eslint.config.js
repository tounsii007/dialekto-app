// ESLint Flat Config — https://eslint.org/docs/latest/use/configure/configuration-files
// Targets TypeScript + React in this Vite project.

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';

export default tseslint.config(
  // Ignore build artifacts and generated output
  {
    ignores: ['dist', 'build', 'node_modules', 'coverage', '*.config.js'],
  },

  // Base JS + TS recommended rules
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // App code (TS + TSX, browser environment)
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // Classic React Hooks rules (the set enforced by react-hooks v5's
      // `recommended` preset). react-hooks v7's `recommended` additionally
      // turns on the React-Compiler rule family (set-state-in-effect,
      // immutability, purity, …) as errors. Adopting those is a deliberate
      // code-quality change, not part of this tooling bump — keep the
      // previously-enforced behaviour to avoid regressing CI.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // React-Refresh wants components to be top-level exports
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      // TS noise we deliberately tolerate
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',

      // Style
      'prefer-const': 'error',
      'no-var': 'error',
      eqeqeq: ['error', 'smart'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
);
