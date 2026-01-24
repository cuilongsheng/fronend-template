module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
  },
  parser: '@typescript-eslint/parser',
  plugins: [
    'react',
    'react-hooks',
    '@typescript-eslint',
    'react-refresh',
  ],
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/recommended',
    'plugin:import/typescript',
    'prettier', // 一定放最后
  ],
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: {
    /** React 18 不需要手动引入 React */
    'react/react-in-jsx-scope': 'off',

    /** props 类型校验交给 TS */
    'react/prop-types': 'off',

    /** 强制 hooks 规则 */
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    /** Fast Refresh 限制 */
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],

    /** TS 规则 */
    '@typescript-eslint/no-unused-vars': ['warn'],
    '@typescript-eslint/no-explicit-any': 'warn',

    // 禁止未声明依赖
    'import/no-extraneous-dependencies': 'error',

    // 强制使用绝对路径别名
    'import/no-relative-parent-imports': 'warn',

    // import 顺序
    'import/order': [
      'warn',
      {
        groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        'newlines-between': 'always',
      },
    ],
  },
}
