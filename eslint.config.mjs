import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import vitest from 'eslint-plugin-vitest'

const eslintConfig = defineConfig([
  ...nextVitals,
  { ...vitest.configs.recommended, files: ['tests/**/*.test.js'] },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
