import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import fsd from 'eslint-plugin-fsd-lint'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'docs', 'coverage', 'playwright-report', 'test-results']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended],
  },
  {
    files: ['src/*/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    plugins: { fsd },
    rules: {
      'fsd/forbidden-imports': 'error',
      'fsd/no-relative-imports': 'error',
      'fsd/no-public-api-sidestep': [
        'error',
        {
          publicApi: {
            enforceForLayers: ['pages', 'widgets', 'features', 'entities'],
            allowSegmentImports: false,
          },
        },
      ],
    },
  },
])
