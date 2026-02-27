/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-order'],
  rules: {
    // 允许 tailwind 的 @apply 等规则
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'variants', 'responsive', 'screen'],
      },
    ],
    // 属性顺序 (简单示例，可根据需要扩展)
    'order/properties-order': [
      'position',
      'top',
      'right',
      'bottom',
      'left',
      'z-index',
      'display',
      'justify-content',
      'align-items',
      'width',
      'height',
      'padding',
      'margin',
      'background',
      'color',
      'font-size',
    ],
    // 允许空源文件 (如仅有注释的 css)
    'no-empty-source': null,
    // 命名规范 (kebab-case)
    'selector-class-pattern': [
      '^[a-z][a-zA-Z0-9_-]+$',
      {
        message: 'Expected class selector to be kebab-case',
      },
    ],
  },
  ignoreFiles: ['dist/**/*', 'node_modules/**/*'],
}
