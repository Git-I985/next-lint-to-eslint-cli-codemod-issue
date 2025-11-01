module.exports = {
  'extends': [
    'plugin:import/recommended',
    'plugin:import/react',
    'plugin:import/typescript',
    'next/core-web-vitals',
    'plugin:@typescript-eslint/recommended',
  ],
  'ignorePatterns': [],
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: [
    '@typescript-eslint',
    'svg-jsx',
  ],
  'rules': {
    'svg-jsx/camel-case-dash': 'error',
    'svg-jsx/camel-case-colon': 'error',
    'svg-jsx/no-style-string': 'error',
    'no-unused-vars': 'off',
    // 'react/jsx-no-bind': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn'],
    '@typescript-eslint/no-explicit-any': ['warn'],
    '@typescript-eslint/ban-ts-comment': ['warn'],
    '@typescript-eslint/no-empty-object-type': ['warn'],
    '@typescript-eslint/no-require-imports': ['warn'],
    'prefer-const': ['warn'],
    'prefer-spread': ['warn'],
    "no-restricted-syntax": [
      "error",
      {
        selector: "JSXOpeningElement[name.name='feGaussianBlur']",
        message:
          "<feGaussianBlur> has spotty Safari support"
      }
    ],
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'next-intl/server',
            importNames: ['getTranslations'],
            message: 'Do not import messages API from next-intl directly, use wrapper instead',
          },
          {
            name: 'next-intl',
            importNames: ['useTranslations'],
            message: 'Do not import messages API from next-intl directly, use wrapper instead',
          },
        ],
      },
    ],
    'import/no-duplicates': ['error'],
    'import/no-unused-modules': ['warn', {
      'unusedExports': true, missingExports: true, ignoreExports: [
      ],
    }],
    'import/no-unresolved': [
      'error',
      {
        'ignore': [
          '\\.png',
          '\\.svg',
          '\\.jpg',
          '\\.jpeg',
          'server-only',
        ],
      },
    ],
  },
};