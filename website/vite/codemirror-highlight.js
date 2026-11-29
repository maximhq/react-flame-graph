// Vite replacement for the old webpack "codemirror-loader":
// turns example source files into pre-highlighted CodeMirror HTML strings.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const CodeMirror = require('codemirror/addon/runmode/runmode.node.js');
require('codemirror/mode/javascript/javascript.js');
require('codemirror/mode/jsx/jsx.js');

const LANGUAGE = 'jsx';

const escapeStyle = style => style.replace(/(^|\s+)/g, '$1cm-');
const escapeText = string =>
  string.replace(/[<&]/g, ch => (ch === '&' ? '&amp;' : '&lt;'));

function highlight(content) {
  let currentStyle = '';
  let currentText = '';
  let html = '';

  const appendToLine = () => {
    if (currentStyle) {
      html += `<span class="${escapeStyle(currentStyle)}">${escapeText(
        currentText
      )}</span>`;
    } else {
      html += escapeText(currentText);
    }
  };

  CodeMirror.runMode(content, LANGUAGE, (text, style) => {
    if (style !== currentStyle) {
      appendToLine();
      currentStyle = style;
      currentText = text;
    } else {
      currentText += text;
    }
  });
  appendToLine();

  return html
    .split(/\n/)
    .map(line => {
      if (!line) {
        line = '&nbsp;'; // Don't collapse empty lines
      }
      return `<pre class="CodeMirror-line" role="presentation">${line}</pre>\n`;
    })
    .join('\n');
}

export function codeMirrorHighlight({ include }) {
  return {
    name: 'codemirror-highlight',
    enforce: 'pre',
    load(id) {
      const file = id.split('?')[0];
      if (!include(file)) {
        return null;
      }
      this.addWatchFile(file);
      const html = highlight(readFileSync(file, 'utf8'));
      return { code: `export default ${JSON.stringify(html)};`, map: null };
    },
  };
}
