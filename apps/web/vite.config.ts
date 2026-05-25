import { defineConfig } from 'vitest/config';

import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';

//
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
  envDir: '../../',

  resolve: {
    alias: {
      '@hooks': '/src/hooks',
      '@components': '/src/components',
      '@libs': '/src/libs',
      '@pages': '/src/pages',
      '@assets': '/src/assets',
      '@provider': '/src/provider',
      '@services': '/src/services',
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      include: ['./src/**/*.{ts,tsx}'],
      exclude: ['**/*/types.ts', '**/*.d.ts', 'src/components/**/*.tsx'],
    },
  },
});
