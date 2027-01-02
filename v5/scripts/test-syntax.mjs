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
        // The two API payloads have identical keys and translated string values.
        if (page === 's102') {
          assert.ok(classes(node).includes('language-json'));
          const message=JSON.parse(text(node));
          const expected=lang==='vi'
            ? [{question:'Ứng dụng nào đã đổi điểm Toán của Andy?',context:'01:47 — Exam App đổi điểm Toán của Andy từ 78 lên 87.'},{answer:'Exam App đã đổi điểm Toán của Andy.'}]
            : [{question:'Which app changed Andy’s maths mark?',context:'01:47 — Exam App changed Andy’s maths mark from 78 to 87.'},{answer:'Exam App changed Andy’s maths mark.'}];
          assert.deepEqual(message,expected[blocks.filter(([id])=>id===page).length]);
          blocks.push([page, classes(node), Object.keys(message)]);
        } else blocks.push([page, classes(node), text(node)]);
      }
      for (const child of node.childNodes ?? []) visit(child);
    }
    visit(parse(readFileSync(file,'utf8')));
  }
  return blocks;
}
const en = examples('en');
assert.equal(en.filter(([page])=>page==='s102').length,2);
assert.deepEqual(examples('vi'), en);
assert.equal(en.filter(([page])=>page==='s34').length,2);
for (const lang of ['bash','python','http','json','yaml','html','javascript'])
  assert.ok(en.some(([,cls])=>cls.includes('language-'+lang)),lang);
console.log('Syntax checked for', en.length, 'examples in each language');
