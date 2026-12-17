import { defineConfig } from 'father';

export default defineConfig({
  esm: {
    output: 'dist',
    redirect: { js: { extension: true } },
    resolveDepSubpath: true,
  },
});
