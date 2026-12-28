// Prefix authored, root-relative HTML URLs in the static build.
// Legacy MDX includes literal and raw HTML from the original notebook. Use
// parse5 source offsets rather than replacing text in code samples or scripts.
import {parse} from 'parse5';
import {readdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

export function projectPaths() {
  let base = '';
  return {
    name: 'notebook-project-paths',
    hooks: {
      'astro:config:done': ({config}) => { base = config.base.replace(/\/$/, ''); },
      'astro:build:done': async ({dir, logger}) => {
        if (!base) return;
        let pages = 0, changes = 0;
        async function visit(folder) {
          for (const item of await readdir(folder, {withFileTypes:true})) {
            const file = join(folder,item.name);
            if (item.isDirectory()) { await visit(file); continue; }
            if (!item.name.endsWith('.html')) continue;
            const html = await readFile(file,'utf8');
            const edits = [];
            function walk(node) {
              for (const attr of node.attrs ?? []) {
                if (!['href','src','poster','action'].includes(attr.name)) continue;
                const value = attr.value;
                if (!value.startsWith('/') || value.startsWith('//') ||
                    value === base || value.startsWith(base+'/')) continue;
                const loc = node.sourceCodeLocation?.attrs?.[attr.name];
                if (!loc) throw new Error('Unlocated URL: '+file+' '+value);
                const raw = html.slice(loc.startOffset,loc.endOffset);
                const match = raw.match(/^[^=]+?=\s*["']?\//);
                if (!match) throw new Error('Cannot prefix URL: '+raw);
                const offset = loc.startOffset+match[0].length-1;
                edits.push(offset);
              }
              for (const child of node.childNodes ?? []) walk(child);
              if (node.content) walk(node.content);
            }
            walk(parse(html,{sourceCodeLocationInfo:true}));
            let result = html;
            for (const offset of edits.sort((a,b)=>b-a))
              result = result.slice(0,offset)+base+result.slice(offset);
            if (edits.length) await writeFile(file,result);
            pages++; changes+=edits.length;
          }
        }
        await visit(fileURLToPath(dir));
        logger.info(`Checked ${pages} HTML pages; prefixed ${changes} legacy URL attributes for ${base}`);
      }
    }
  };
}
