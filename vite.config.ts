/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react-swc';

function inlineCssPlugin(): Plugin {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        if (!bundle) return html;
        let result = html;
        for (const [fileName, chunk] of Object.entries(bundle)) {
          if (
            fileName.endsWith('.css') &&
            chunk.type === 'asset' &&
            typeof chunk.source === 'string'
          ) {
            const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const linkRegex = new RegExp(
              `<link[^>]*rel=["']stylesheet["'][^>]*href=["'][^"']*${escaped}["'][^>]*>`,
              'g',
            );
            if (linkRegex.test(result)) {
              result = result.replace(
                linkRegex,
                `<style>${chunk.source}</style>`,
              );
              delete bundle[fileName];
            }
          }
        }
        return result;
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineCssPlugin()],
  base: '/',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
});
