// Apply one external-link policy to every generated educational page.
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, '..', '_site');
const website = new URL('https://goolamabbas.github.io/separate-intelligence-and-search/');
function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) { visit(file); continue; }
    if (!entry.name.endsWith('.html')) continue;
    const pageUrl = new URL(path.relative(output, file).split(path.sep).join('/'), website);
    let html = fs.readFileSync(file, 'utf8');
    html = html.replace(/<a\b([^>]*\bhref="([^"]+)"[^>]*)>([\s\S]*?)<\/a>/g, (original, attributes, href, content) => {
      const destination = new URL(href.replaceAll('&amp;', '&'), pageUrl);
      const internal = destination.origin === website.origin && destination.pathname.startsWith(website.pathname);
      if (!['http:', 'https:'].includes(destination.protocol) || internal) return original;
      return `<a${attributes} target="_blank" rel="noopener noreferrer">${content}<span class="external-note"> (new tab)</span></a>`;
    });
    html = html.replace('</head>', '<style>.external-note{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}@media print{.external-note{display:none}}</style></head>');
    fs.writeFileSync(file, html);
  }
}
visit(output);
