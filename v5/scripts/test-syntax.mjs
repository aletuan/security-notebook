// Run against either build. Check the examples, not the colour-coded Terminal output.
import {readFileSync, readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {parse} from 'parse5';
const root = process.argv[2] ?? 'dist';
const text = n => n.nodeName === '#text' ? n.value : n.childNodes.map(text).join('');
const classes = n => n.attrs?.find(a => a.name === 'class')?.value ?? '';
function examples(lang) {
  const blocks = [];
  for (const page of readdirSync(root+'/'+lang,{withFileTypes:true}).filter(f=>f.isDirectory()).map(f=>f.name).sort()) {
    const file = root+'/'+lang+'/'+page+'/index.html';
    function visit(node) {
      if (node.tagName === 'code' && node.parentNode.tagName === 'pre' && classes(node).includes('syntax-')) {
        const tokens = node.childNodes.filter(child=>classes(child).startsWith('token '));
        assert.ok(tokens.length, 'No highlighting in '+file);
        assert.ok(!node.childNodes.some(child=>child.tagName && child.tagName!=='span'),file);
        if (page === 's34') {
          assert.deepEqual(tokens.filter(t=>classes(t).includes('keyword')).map(text),['if','then','else','fi']);
          assert.ok(text(node).includes('  echo "New notice for $course"'));
        }
        if (text(node).includes("<<'PY'")) assert.ok(tokens.some(t=>text(t)==='def'),file);
        blocks.push([page, classes(node), text(node)]);
      }
      for (const child of node.childNodes ?? []) visit(child);
    }
    visit(parse(readFileSync(file,'utf8')));
  }
  return blocks;
}
const en = examples('en');
assert.deepEqual(examples('vi'), en);
assert.equal(en.filter(([page])=>page==='s34').length,2);
for (const lang of ['bash','python','http','json','yaml','html','javascript'])
  assert.ok(en.some(([,cls])=>cls.includes('language-'+lang)),lang);
console.log('Syntax checked for', en.length, 'examples in each language');
