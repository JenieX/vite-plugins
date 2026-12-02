import { defineConfig } from 'vite';
import { addMetadataBlock } from '@jeniex/vite-plugins';
import path from 'node:path';

const config = defineConfig({
  input: path.resolve(import.meta.dirname, 'src/main.ts'),

  build: {
    minify: false,

    rolldownOptions: {
      output: {
        format: 'esm',
        entryFileNames: 'main.js',
      },
    },
  },
  plugins: [addMetadataBlock()],
});

export default config;
