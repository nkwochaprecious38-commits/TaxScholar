import type { ReactNode } from 'react';

// Small, dependency-free Markdown renderer (headings, lists, bold/italic/code, links, tables). Escapes all HTML.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(s: string): string {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
export function mdToHtml(md: string): string {
  const lines = md.replace(/\r/g, '').split('\n');
  const out: string[] = []; let list: 'ul' | 'ol' | null = null; let i = 0;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } };
  while (i < lines.length) {
    const l = lines[i];
    const h = /^(#{1,4})\s+(.*)$/.exec(l);
    if (h) { close(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? '')) {
      close(); const row = (r: string, tag: string) => `<tr>${r.trim().replace(/^\||\|$/g, '').split('|').map((c) => `<${tag}>${inline(c.trim())}</${tag}>`).join('')}</tr>`;
      const rows = [row(l, 'th')]; i += 2;
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(row(lines[i++], 'td'));
      out.push(`<table>${rows.join('')}</table>`); continue;
    }
    const ul = /^\s*[-*]\s+(.*)$/.exec(l); const ol = /^\s*\d+[.)]\s+(.*)$/.exec(l);
    if (ul || ol) { const t = ul ? 'ul' : 'ol'; if (list !== t) { close(); out.push(`<${t}>`); list = t; } out.push(`<li>${inline((ul || ol)![1])}</li>`); i++; continue; }
    close();
    if (l.trim()) out.push(`<p>${inline(l)}</p>`);
    i++;
  }
  close();
  return out.join('\n');
}
export default function Markdown({ text }: { text: string }): ReactNode {
  return <div className="prose-ts" dangerouslySetInnerHTML={{ __html: mdToHtml(text) }} />;
}
