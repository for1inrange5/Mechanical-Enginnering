import fs from "node:fs";
import path from "node:path";

const collator = new Intl.Collator("id-ID", {
  numeric: true,
  sensitivity: "base",
});

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function findMatchingClose(html, openTagEnd, tagName) {
  const re = new RegExp(`<\\/?${tagName}(?=\\s|>|\\/)`, "gi");
  re.lastIndex = openTagEnd;
  let depth = 1;
  let match;
  while ((match = re.exec(html)) !== null) {
    if (match[0].startsWith("</")) {
      depth--;
      if (depth === 0) {
        const closeEnd = html.indexOf(">", match.index);
        return closeEnd === -1 ? -1 : { start: match.index, end: closeEnd + 1 };
      }
    } else {
      depth++;
    }
  }
  return -1;
}

function parseDirectListItems(innerHtml) {
  const items = [];
  const re = /<\/?li(?=\s|>|\/)/gi;
  let depth = 0;
  let itemStart = -1;
  let match;

  while ((match = re.exec(innerHtml)) !== null) {
    if (match[0].startsWith("</")) {
      depth--;
      if (depth === 0 && itemStart !== -1) {
        const closeEnd = innerHtml.indexOf(">", match.index);
        if (closeEnd === -1) return null;
        items.push(innerHtml.slice(itemStart, closeEnd + 1));
        itemStart = -1;
      }
    } else {
      if (depth === 0) itemStart = match.index;
      depth++;
    }
  }

  return depth === 0 ? items : null;
}

function extractEntryMeta(liHtml) {
  const m = liHtml.match(
    /<div class="desc">[\s\S]*?<a\s+[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/i,
  );
  if (!m) {
    return { isFolder: false, title: decodeHtmlEntities(liHtml.replace(/<[^>]+>/g, "")).trim() };
  }
  const href = m[1];
  const title = decodeHtmlEntities(m[2].replace(/<[^>]+>/g, "")).trim();
  return {
    isFolder: href.endsWith("/"),
    title,
  };
}

function sortFolderListHtml(html) {
  if (!html.includes('data-quartz-plugin="folder-page"')) {
    return { html, folderPage: false, changed: false };
  }

  const pluginIdx = html.indexOf('data-quartz-plugin="folder-page"');
  const ulOpenIdx = html.indexOf('<ul class="section-ul">', pluginIdx);
  if (ulOpenIdx === -1) {
    return { html, folderPage: true, changed: false };
  }

  const ulOpenEnd = ulOpenIdx + '<ul class="section-ul">'.length;
  const ulClose = findMatchingClose(html, ulOpenEnd, "ul");
  if (ulClose === -1) {
    return { html, folderPage: true, changed: false };
  }

  const inner = html.slice(ulOpenEnd, ulClose.start);
  const rawItems = parseDirectListItems(inner);
  if (!rawItems || rawItems.length <= 1) {
    return { html, folderPage: true, changed: false };
  }

  const decorated = rawItems.map((raw, index) => ({
    raw,
    index,
    ...extractEntryMeta(raw),
  }));

  decorated.sort((a, b) => {
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1;
    const cmp = collator.compare(a.title, b.title);
    return cmp !== 0 ? cmp : a.index - b.index;
  });

  const sortedInner = decorated.map((d) => d.raw).join("");
  if (sortedInner === inner) {
    return { html, folderPage: true, changed: false };
  }

  return {
    html: html.slice(0, ulOpenEnd) + sortedInner + html.slice(ulClose.start),
    folderPage: true,
    changed: true,
  };
}

const outDir = process.argv[2];
if (!outDir || !fs.existsSync(outDir)) {
  console.error("Usage: node sort-folder-pages.mjs <built-site-dir>");
  process.exit(1);
}

const htmlFiles = walkHtml(outDir);
if (htmlFiles.length === 0) {
  console.error(`No HTML files found in ${outDir}`);
  process.exit(1);
}

let folderPages = 0;
let reordered = 0;

for (const file of htmlFiles) {
  const original = fs.readFileSync(file, "utf8");
  const result = sortFolderListHtml(original);
  if (result.folderPage) folderPages++;
  if (result.changed) {
    fs.writeFileSync(file, result.html, "utf8");
    reordered++;
    console.log(`Sorted: ${path.relative(outDir, file)}`);
  }
}

console.log(`Checked ${folderPages} folder page(s), reordered ${reordered}.`);
