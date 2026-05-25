import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/dto/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  // splitting: false,
  // sourcemap: true,
  // treeshake: true,
  // platform: 'node',
  outDir: 'dist',
});
