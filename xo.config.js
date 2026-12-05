/**
 * @import {FlatXoConfig} from 'xo'
 */

/** @type {FlatXoConfig} */
const xoConfig = [
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      '@stylistic/no-mixed-operators': 'off',
      '@typescript-eslint/no-shadow': 'off',
      complexity: 'off',
      curly: 'off',
      'jsdoc/check-indentation': 'off',
      'jsdoc/check-line-alignment': 'off',
      'jsdoc/informative-docs': 'off',
      'jsdoc/require-asterisk-prefix': 'off',
      'max-depth': 'off',
      'no-await-in-loop': 'off',
      'no-shadow': 'off',
      'prefer-arrow-callback': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/consistent-boolean-name': 'off',
      'unicorn/max-nested-calls': 'off',
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-simple-condition-first': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {
    files: ['package.json'],
    rules: {
      'package-json/no-empty-fields': 'off',
      'package-json/no-orphan-types': 'off',
      'package-json/prefer-side-effects-field': 'off',
      'package-json/require-engines': 'off',
      'package-json/sort-properties': 'off'
    }
  }
]

export default xoConfig
