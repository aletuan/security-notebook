// Only opt-in source examples. Terminal transcripts retain their authored colors.
import Prism from 'prismjs';
import 'prismjs/components/prism-bash.js';
import 'prismjs/components/prism-python.js';
import 'prismjs/components/prism-json.js';
import 'prismjs/components/prism-yaml.js';
import 'prismjs/components/prism-http.js';
import {parseFragment} from 'parse5';

// Request examples omit the HTTP version and sometimes split query parameters.
const http = Prism.languages.extend('http', {});
http['request-line'].pattern = /^(?:GET|POST) [^\r\n]+/m;
http['request-line'].inside['request-target'].pattern = /^(\s)\/\S*/;
const grammars = {
  http,
  javascript: {...Prism.languages.javascript, variable: /\b[A-Za-z_$][\w$]*\b/},
  python: {...Prism.languages.python, variable: /\b[A-Za-z_]\w*\b/}
};
const text = node => node.nodeName === '#text' ? node.value : node.childNodes.map(text).join('');
const highlight = (source, language) => Prism.highlight(source, grammars[language] ?? Prism.languages[language], language);

function render(source, language) {
  // These quoted heredocs contain a whole lesson script, not a shell string.
  const parts = language === 'bash' && source.match(/^([\s\S]*?<<'(PY|END)'[^\n]*\n)([\s\S]*?)(\n\2(?:\n|$))([\s\S]*)$/);
  if (!parts) return highlight(source, language);
  const [, start, marker, body, end, rest] = parts;
  return highlight(start, 'bash') + highlight(body, marker === 'PY' ? 'python' : 'bash')
    + '<span class="token delimiter">' + end + '</span>' + highlight(rest, 'bash');
}

export function syntaxEdit(node) {
  if (node.tagName !== 'code' || node.parentNode?.tagName !== 'pre') return;
  const classes = node.attrs.find(a => a.name === 'class')?.value ?? '';
  const language = classes.match(/\blanguage-([\w-]+)/)?.[1];
  if (!language || !/\bsyntax-(dark|light)\b/.test(classes)) return;
  if (node.childNodes.some(child => child.nodeName !== '#text'))
    throw new Error('Source must contain escaped text only: ' + language);
  const source = text(node);
  const output = render(source, language);
  if (text(parseFragment(output)) !== source) throw new Error('Highlighting changed ' + language + ' source');
  const {startTag, endTag} = node.sourceCodeLocation;
  return {start:startTag.endOffset, end:endTag.startOffset, output};
}
