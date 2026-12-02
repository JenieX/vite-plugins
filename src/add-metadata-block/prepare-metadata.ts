import path from 'node:path';

const project = path.basename(process.cwd());

function prepareMetadata(metadata: Record<string, string | string[]>) {
  const namespace = 'https://github.com/JenieX/user-js-work';
  delete metadata.$schema;

  return {
    name: project,
    ...metadata,
    namespace,
    author: 'JenieX',
    supportURL: `${namespace}/issues`,
    homepageURL: `${namespace}/tree/main/${project}`,
    updateURL: `${namespace}/raw/refs/heads/main/${project}/dist/${project}.meta.js`,
    downloadURL: `${namespace}/raw/refs/heads/main/${project}/dist/${project}.user.js`,
    license: 'MIT',
  };
}

export { project, prepareMetadata };
