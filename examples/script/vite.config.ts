import { defineConfig } from 'vite';
import { addMetadataBlock } from '@jeniex/vite-plugins';
import path from 'node:path';

const metadataPath = path.resolve(import.meta.dirname, 'metadata.jsonc');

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
  plugins: [addMetadataBlock(metadataPath)],
});

export default config;
