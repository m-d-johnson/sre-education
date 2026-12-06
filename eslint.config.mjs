// Lints the scripts, the theme and the modules' components (npm run lint; part of npm run check).
// Markdown, JSON and YAML have their own checks, so they're off here.
import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  markdown: false,
  jsonc: false,
  yaml: false,
  ignores: [
    '**/site/**',
    '**/dist/**',
    '**/dist-*/**',
    '**/.slidev/**',
    'pdf/**',
    // Examples of insecure code, for testing the Semgrep rules: they are meant to break the lint rules.
    '.semgrep/**',
    '**/*.md',
  ],
}, {
  // Scripts are command-line tools: printing and exiting are their job. Their tests run under Node too.
  files: [
    'scripts/**',
    '.claude/**',
    'mcp/**',
    'tests/**',
  ],
  rules: {
    'no-console': 'off',
    'node/prefer-global/process': 'off',
  },
}, {
  // The unit tests use Node's own runner (npm test): there's no Vitest here.
  files: ['tests/**'],
  rules: {
    'test/no-import-node-test': 'off',
  },
})
