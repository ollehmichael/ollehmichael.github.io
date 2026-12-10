import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

const root = path.dirname(fileURLToPath(import.meta.url));

/**
 * Static images resolve to the shape Next gives them at build time: { src, width, height }.
 * Vite would otherwise hand back a bare URL string, and every `image.src` in the code would break.
 */
function staticImages(): Plugin {
  return {
    name: 'static-images',
    enforce: 'pre',
    load(id) {
      const file = id.split('?')[0];
      if (!/\.(png|jpe?g|gif|webp|svg)$/.test(file)) return null;
      const src =
        '/' +
        path
          .relative(path.join(root, 'public'), file)
          .split(path.sep)
          .join('/');
      return `export default { src: ${JSON.stringify(src)}, width: 64, height: 64 };`;
    },
  };
}

export default defineConfig({
  plugins: [staticImages(), react()],
  resolve: { alias: { '@': root } },
  // Tests never need Tailwind; an inline config stops Vite reading Next's string-style postcss.config.mjs.
  css: { postcss: { plugins: [] } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.tsx'],
    include: ['{app,components,lib,scripts,test}/**/*.test.{ts,tsx}'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    coverage: {
      provider: 'v8',
      include: [
        'app/**/*.{ts,tsx}',
        'components/**/*.{ts,tsx}',
        'lib/**/*.{ts,tsx}',
      ],
      exclude: ['**/*.test.{ts,tsx}', '**/*.d.ts'],
      thresholds: {
        lines: 100,
        branches: 100,
        functions: 100,
        statements: 100,
      },
    },
  },
});
