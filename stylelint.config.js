export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'declaration-property-value-disallowed-list': {
      '/.+/': [/\.\d+px\b/i],
      display: [/\bgrid\b/i],
    },
  },
  overrides: [
    {
      files: ['src/app/styles/base.css'],
      rules: {
        'import-notation': 'string',
        'at-rule-no-unknown': [true, { ignoreAtRules: ['theme'] }],
      },
    },
    {
      files: ['**/*.module.css'],
      rules: {
        'selector-class-pattern': '^[a-z][a-zA-Z0-9]*$',
        'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global', 'local'] }],
      },
    },
  ],
}
