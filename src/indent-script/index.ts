import type { Plugin } from 'vite';
import MagicString from 'magic-string';

function indentScript(): Plugin {
  return {
    name: 'indent-script',
    enforce: 'post',
    renderChunk: {
      order: 'post',
      handler: (code) => {
        const instance = new MagicString(code);

        instance.prepend('\n      ');

        return {
          code: instance.toString(),
          map: instance.generateMap({ hires: true }),
        };
      },
    },
  };
}

export default indentScript;
