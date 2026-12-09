import path from 'node:path';

const project = path.basename(path.resolve(process.cwd(), '../'));

function prepareMetadata(metadata: Record<string, string | string[]>) {
  const namespace = 'https://github.com/JenieX/user-js-orange';
  delete metadata.$schema;

  const { icon, ...remainingMetadata } = metadata;

  return {
    name: project,
    ...remainingMetadata,
    namespace,
    author: 'JenieX',
    supportURL: `${namespace}/issues`,
    homepageURL: `${namespace}/tree/main/${project}`,
    updateURL: `${namespace}/raw/refs/heads/main/${project}/dist/${project}.meta.js`,
    downloadURL: `${namespace}/raw/refs/heads/main/${project}/dist/${project}.user.js`,
    icon:
      icon ||
      'https://github.com/JenieX/assets/raw/main/icons/violentmonkey.png',
    license: 'MIT',
  } as {
    name: string;
    version: string;
    namespace: string;
    author: string;
    supportURL: string;
    homepageURL: string;
    updateURL?: string;
    downloadURL?: string;
    icon: string;
    license: string;
  };
}

export { project, prepareMetadata };
