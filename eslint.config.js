import js from '@eslint/js'
import globals from 'globals'
import eslintConfigPrettier from 'eslint-config-prettier'

export default [
  // 依赖与本地临时区（均已 gitignore，CI 拿不到）。
  { ignores: ['node_modules/**', '.probe/**', '.agents/notes/research/**'] },

  js.configs.recommended,

  // 宿主半端（index.js）与 tools/*.mjs：Node 全局。
  {
    languageOptions: {
      globals: { ...globals.node },
    },
  },

  // 浏览器半端：client.js 是纯 CJS bundle，用浏览器全局。
  {
    files: ['client.js'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },

  {
    rules: {
      // `_` 前缀是仓内既有的「有意不用」写法。
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
  },

  eslintConfigPrettier,
]
