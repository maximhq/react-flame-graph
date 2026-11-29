import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { codeMirrorHighlight } from './vite/codemirror-highlight.js';
import { flowJsx } from './vite/flow-jsx.js';

const SRC_DIR = fileURLToPath(new URL('./src/', import.meta.url));
const CODE_DIR = fileURLToPath(new URL('./src/code/', import.meta.url));

export default defineConfig({
  plugins: [
    // Files in src/code/ are example snippets rendered as highlighted HTML.
    codeMirrorHighlight({ include: file => file.startsWith(CODE_DIR) }),
    flowJsx({
      include: file =>
        file.startsWith(SRC_DIR) &&
        !file.startsWith(CODE_DIR) &&
        file.endsWith('.js'),
    }),
  ],
  build: {
    outDir: 'build',
  },
});
