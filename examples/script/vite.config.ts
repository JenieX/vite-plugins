import { defineConfig } from 'vite';
import { addMetadataBlock } from '@jeniex/vite-plugins';
import path from 'node:path';

const script = path.basename(import.meta.dirname);
const userJS = path.basename(path.resolve(import.meta.dirname, '..'));

const config = defineConfig({
  input: path.resolve(import.meta.dirname, 'src/main.ts'),

  build: {
    sourcemap: true,
    minify: false,

    outDir: '../dist',
    emptyOutDir: false,

    rolldownOptions: {
      output: {
        format: 'esm',
        entryFileNames: `${script}.js`,
        sourcemapBaseUrl: `http://localhost:1017/serve/${userJS}`,
      },
    },
  },
  plugins: [addMetadataBlock()],
});

export default config;
