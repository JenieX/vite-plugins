import { defineConfig } from 'vite';
import {
  formatHTML,
  removeHTMLComments,
  renameHTML,
} from '@jeniex/vite-plugins';
import '@jeniex/inspect';

const config = defineConfig({
  base: './',

  plugins: [
    removeHTMLComments(),
    formatHTML(),
    renameHTML('basic-example'),
  ],
});

export default config;
