import { defineConfig } from 'eslint/config';
import { globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts', '.github/**']),
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },
]);
