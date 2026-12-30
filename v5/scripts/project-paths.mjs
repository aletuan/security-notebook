import {syntaxEdit} from './syntax.mjs';
// Prefix authored, root-relative HTML URLs in the static build.
// Legacy MDX includes literal and raw HTML from the original notebook. Use
// parse5 source offsets rather than replacing text in code samples or scripts.
import {technicalEdits} from './technical-text.mjs';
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
        let pages = 0, changes = 0;
        async function visit(folder) {
          for (const item of await readdir(folder, {withFileTypes:true})) {
            const file = join(folder,item.name);
            if (item.isDirectory()) { await visit(file); continue; }
            if (!item.name.endsWith('.html')) continue;
            const html = await readFile(file,'utf8');
            const document = parse(html,{sourceCodeLocationInfo:true});
            const edits = technicalEdits(document,html);
            function walk(node) {
              const syntax = syntaxEdit(node);
              if (syntax) edits.push(syntax);
              for (const attr of node.attrs ?? []) {
                if (!base || !['href','src','poster','action'].includes(attr.name)) continue;
                const value = attr.value;
                if (!value.startsWith('/') || value.startsWith('//') ||
                    value === base || value.startsWith(base+'/')) continue;
                const loc = node.sourceCodeLocation?.attrs?.[attr.name];
                if (!loc) throw new Error('Unlocated URL: '+file+' '+value);
                const raw = html.slice(loc.startOffset,loc.endOffset);
                const match = raw.match(/^[^=]+?=\s*["']?\//);
                if (!match) throw new Error('Cannot prefix URL: '+raw);
                const offset = loc.startOffset+match[0].length-1;
                edits.push({start:offset,end:offset,output:base});
                changes++;
              }
              for (const child of node.childNodes ?? []) walk(child);
              if (node.content) walk(node.content);
            }
            walk(document);
            let result = html;
            for (const {start,end,output} of edits.sort((a,b)=>b.start-a.start))
              result = result.slice(0,start)+output+result.slice(end);
            if (edits.length) await writeFile(file,result);
            pages++;
          }
        }
        await visit(fileURLToPath(dir));
        logger.info(`Checked ${pages} HTML pages; prefixed ${changes} legacy URL attributes for ${base}`);
      }
    }
  };
}
