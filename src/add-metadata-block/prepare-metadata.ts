import path from 'node:path';

function prepareMetadata(metadata: Record<string, string | string[]>) {
  const name = path.basename(process.cwd());

  const namespace = 'https://github.com/JenieX/user-js-work';
  delete metadata.$schema;

  return {
    name,
    ...metadata,
    namespace,
    author: 'JenieX',
    supportURL: `${namespace}/issues`,
    homepageURL: `${namespace}/tree/main/${name}`,
    updateURL: `${namespace}/raw/refs/heads/main/${name}/dist/${name}.meta.js`,
    downloadURL: `${namespace}/raw/refs/heads/main/${name}/dist/${name}.user.js`,
    license: 'MIT',
  };
}

export { prepareMetadata };
