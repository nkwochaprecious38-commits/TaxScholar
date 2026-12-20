import { mdToHtml } from '@/components/Markdown';

/** Client-side export. "doc" produces an HTML-based .doc that Microsoft Word opens natively. */
export function exportDoc(name: string, markdown: string, kind: 'doc' | 'md') {
  const safe = name.replace(/[^a-z0-9-_]+/gi, '-').slice(0, 60) || 'taxscholar';
  let blob: Blob; let file: string;
  if (kind === 'md') { blob = new Blob([markdown], { type: 'text/markdown' }); file = `${safe}.md`; }
  else {
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:Calibri,Arial,sans-serif;line-height:1.5}table{border-collapse:collapse}td,th{border:1px solid #888;padding:4px 8px}</style></head><body>${mdToHtml(markdown)}</body></html>`;
    blob = new Blob(['\ufeff', html], { type: 'application/msword' }); file = `${safe}.doc`;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
