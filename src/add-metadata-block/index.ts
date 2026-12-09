import JSON5 from 'json5';
import MagicString from 'magic-string';
import fsp from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import { createMetadataBlock } from './create-metadata-block';
import { developerTemplate } from './developer-template';
import { existsFolderSync } from '@jeniex/utils/node';
import { project, prepareMetadata } from './prepare-metadata';

let watchingMetadata = false;

async function addMetadataBlock(root: string): Promise<Plugin> {
  const nodeModulesPath = path.resolve(root, '../../', 'node_modules');
  const standAlone = !existsFolderSync(nodeModulesPath);
  // const standAlone = true;
  // console.log({ standAlone });

  const metadataPath = path.resolve(root, '../', 'metadata.jsonc');

  return {
    name: 'add-metadata-block',
    enforce: 'post',
    async buildStart() {
      if (!watchingMetadata) {
        watchingMetadata = true;
        this.addWatchFile(metadataPath);
      }
    },
    renderChunk: {
      order: 'post',
      async handler(code) {
        const metadataString = await fsp.readFile(metadataPath, 'utf-8');
        const metadata = prepareMetadata(JSON5.parse(metadataString));

        metadata.name = `jx-${metadata.name}`;
        const metadataBlock = createMetadataBlock(metadata);

        const distPath = path.resolve(process.cwd(), '../', 'dist');

        if (!existsFolderSync(distPath)) {
          await fsp.mkdir(distPath, { recursive: true });
        }

        if (!standAlone) {
          await fsp.writeFile(
            path.join(distPath, `${project}.meta.js`),
            metadataBlock,
          );

          metadata.name += '-dev';
          metadata.version = '0.0.0';
          delete metadata.updateURL;
          delete metadata.downloadURL;
          metadata.icon = metadata.icon.replace(
            'violentmonkey',
            'violentmonkey-beta',
          );

          const developerMetadataBlock = createMetadataBlock(metadata);
          const developerCode = developerTemplate.replaceAll(
            '{user-js}',
            project,
          );

          await fsp.writeFile(
            path.join(distPath, `${project}.dev.js`),
            developerMetadataBlock + developerCode,
          );
        }

        const instance = new MagicString(code);

        instance.prepend(metadataBlock);

        return {
          code: instance.toString(),
          map: instance.generateMap({ hires: true }),
        };
      },
    },
  };
}

export { addMetadataBlock };
