// Mark up only rendered lesson prose. Keep source bytes, entities and authored links intact.
import {isIP} from 'node:net';
const excluded = new Set(['pre','script','style','svg','math','kbd','samp','textarea',
  'button','select','option','output','input','nav','footer','aside','template','canvas']);

// Keep addresses ahead of protocols so "https" inside a URL is never a separate token.
// Limit domain suffixes to the notebook's examples. File names like notice.sh are code.
const tokens = /(?<url>https?:\/\/[\w.:[\]-]+(?:[/?#][^\s<>"“”]*)?)|(?<domain>\b(?:[\w-]+\.)+(?:edu|example)\b)|(?<ipv4>\b(?:\d{1,3}\.){3}\d{1,3}\b)|(?<ipv6>(?<![\w:])(?:[\da-fA-F]{0,4}:){2,7}[\da-fA-F]{0,4}(?![\w:]))|(?<port>(?<=\b[Pp]ort |[Cc]ổng )\d{1,5}\b|\b(?:443|8443)\b|#53\b)|(?<protocol>\b(?:HTTPS?|DNS|TLS|TCP|UDP|SSH|FTP|SMTP|DHCP|ICMP|QUIC|ARP|SFTP)\b)|(?<keys>\b(?:Command|Control|Ctrl|Alt|Shift) \+ (?:Space|[A-Z])\b)|(?<key>(?:[Pp]ress(?:es)?|[Nn]hấn) (?:Return|Enter|Escape)\b)/gu;

const wrap = (kind, value) => '<span class="tech-'+kind+'">'+value+'</span>';
function prose(raw) {
  return raw.replace(tokens, (...args) => {
    const groups=args.at(-1), value=args[0];
    if (groups.keys) return value.split(' + ').map(k=>'<kbd>'+k+'</kbd>').join(' + ');
    if (groups.key) return value.replace(/\w+$/, k=>'<kbd>'+k+'</kbd>');
    if (groups.ipv4 || groups.ipv6) return isIP(value) ? wrap(groups.ipv4?'ip':'ipv6',value) : value;
    if (groups.port) return wrap('port',value);
    if (groups.protocol) return wrap('protocol',value);
    const address=value.replace(/[.,;:!?)]+$/,'');
    return wrap(groups.url?'url':'domain',address)+value.slice(address.length);
  });
}

// Whole commands that a lesson asks readers to enter. Other inline code may be
// a flag, a filename, output or a fragment, and should never imply "run this".
const commands = new Set(['networksetup -listallnetworkservices','nslookup harvard.edu','ps -o pid,ppid,uid,rss,comm',
  'vmmap $$','top','id','bash notice.sh','sw_vers -productVersion','softwareupdate --list','ls -l']);
export function technicalEdits(document, html) {
  const edits=[];
  function visit(node, article=false, code=false) {
    const tag=node.tagName;
    if (excluded.has(tag) || node.attrs?.some(a=>a.name==='contenteditable' ||
      (a.name==='id' && /^lab\d+/.test(a.value)))) return;
    if (article && node.nodeName==='#text' && node.sourceCodeLocation) {
      const {startOffset:start,endOffset:end}=node.sourceCodeLocation;
      const raw=html.slice(start,end);
      let output=raw;
      if (code && commands.has(raw)) output=wrap((raw==='nslookup harvard.edu'||raw==='networksetup -listallnetworkservices')?'command-line':'command',raw);
      else if (code && raw==='q') output='<kbd>q</kbd>';
      else if (!code || /^(?:https?:\/\/|[\w.-]+\.(?:edu|example)$|#53$)/.test(raw) || isIP(raw))
        output=prose(raw);
      if (raw!==output) edits.push({start,end,output});
    }
    for (const child of node.childNodes??[]) visit(child,article||tag==='article',code||tag==='code');
  }
  visit(document);
  return edits;
}
