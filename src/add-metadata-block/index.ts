import JSON5 from 'json5';
import MagicString from 'magic-string';
import fsp from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import { createMetadataBlock } from './create-metadata-block';
import { project, prepareMetadata } from './prepare-metadata';
import { existsFolderSync } from '@jeniex/utils/node';

async function addMetadataBlock(): Promise<Plugin> {
  const metadataPath = path.resolve(process.cwd(), 'metadata.jsonc');
  const metadataString = await fsp.readFile(metadataPath, 'utf-8');
  const metadata = prepareMetadata(JSON5.parse(metadataString));

  metadata.name = `jx-${metadata.name}`;
  const metadataBlock = createMetadataBlock(metadata);

  const distPath = path.resolve(process.cwd(), '../', 'dist');

  if (!existsFolderSync(distPath)) {
    await fsp.mkdir(distPath, { recursive: true });
  }

  await fsp.writeFile(path.join(distPath, `${project}.meta.js`), metadataBlock);

  // await fsp.writeFile(path.join(distPath, `${project}.dev.js`), developerScript);

  return {
    name: 'add-metadata-block',
    enforce: 'post',
    renderChunk: {
      order: 'post',
      async handler(code) {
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
