import '@jeniex/inspect';
// import { addMetadataBlock } from '@jeniex/vite-plugins';
import { createViteConfig } from '@jeniex/create-vite-config';
import { defineConfig, type UserConfig, type Plugin } from 'vite';

const config: UserConfig = {
  ...createViteConfig(import.meta.dirname),
};

// const plugins: Plugin[] = [];

// for (const plugin of config.plugins!) {
//   const { name: pluginName } = (await plugin) as Plugin;

//   if (pluginName !== 'add-metadata-block') {
//     plugins.push(plugin as Plugin);
//   }
// }

// config.plugins = plugins;

// config.plugins!.push(addMetadataBlock(import.meta.dirname));

export default defineConfig(config);
