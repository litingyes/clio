import { defineConfig } from 'vite-plus'

export default defineConfig({
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
    plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import', 'react', 'react-perf'],
  },
  fmt: {
    tabWidth: 2,
    singleQuote: true,
    semi: false,
  },
  staged: {
    '*': 'vp check --fix',
  },
})
