import type { Plugin } from 'vite';

function addMetadataBlock(name: string): Plugin {
  return {
    name: 'add-metadata-block',
    generateBundle: {
      order: 'post',
      async handler(outputOptions, bundle) {
        const indexHtml = bundle['index.html'];
        if (!indexHtml || indexHtml.type !== 'asset') return;

        this.emitFile({
          type: 'asset',
          fileName: `${name}.html`,
          source: indexHtml.source,
        });

        delete bundle['index.html'];
      },
    },
  };
}

export default addMetadataBlock;
