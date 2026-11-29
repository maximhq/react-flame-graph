// Strips Flow annotations and compiles JSX in the site's .js sources with Babel,
// since Vite's built-in transformer understands neither Flow nor JSX in .js files.
import { transformAsync } from '@babel/core';

export function flowJsx({ include }) {
  return {
    name: 'flow-jsx',
    enforce: 'pre',
    async transform(code, id) {
      const file = id.split('?')[0];
      if (!include(file)) {
        return null;
      }
      const result = await transformAsync(code, {
        filename: file,
        babelrc: false,
        configFile: false,
        sourceMaps: true,
        presets: [
          '@babel/preset-flow',
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
      });
      return { code: result.code, map: result.map };
    },
  };
}
