function prepareMetadata(options: Record<string, string | string[]>) {
  const name = 'ops';

  const namespace = 'https://github.com/JenieX/user-js-work';

  return {
    ...options,
    name,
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
