import fs from "node:fs";
import path from "node:path";

const MARKER = "data-sidebar-toggle";

const INLINE_SCRIPT = `<script type="application/javascript" data-persist="true" ${MARKER}>(function(){if(window.__sidebarToggleInstalled)return;window.__sidebarToggleInstalled=true;var KEY="sidebar-collapsed";var ROOT=document.documentElement;var CLOSE_ICON='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>';var OPEN_ICON='<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>';function readState(){try{return localStorage.getItem(KEY)==="true";}catch(e){return false;}}function saveState(val){try{localStorage.setItem(KEY,val?"true":"false");}catch(e){}}function syncAria(collapsed){var c=document.querySelectorAll(".sidebar-toggle-btn");for(var i=0;i<c.length;i++)c[i].setAttribute("aria-expanded",collapsed?"false":"true");var o=document.querySelectorAll(".sidebar-reopen-btn");for(var j=0;j<o.length;j++)o[j].setAttribute("aria-expanded",collapsed?"false":"true");}function setCollapsed(val){if(val){ROOT.setAttribute("data-sidebar-collapsed","true");}else{ROOT.removeAttribute("data-sidebar-collapsed");}saveState(val);syncAria(val);}function mount(){var bar=document.querySelector(".sidebar.left > .flex-component");if(bar&&!bar.querySelector(".sidebar-toggle-btn")){var wrap=document.createElement("div");wrap.className="sidebar-toggle-wrap";var btn=document.createElement("button");btn.type="button";btn.className="sidebar-toggle-btn";btn.setAttribute("aria-label","Sembunyikan navigasi");btn.title="Sembunyikan navigasi";btn.innerHTML=CLOSE_ICON;btn.addEventListener("click",function(){setCollapsed(true);});wrap.appendChild(btn);bar.appendChild(wrap);}var reopen=document.querySelector(".sidebar-reopen-btn");if(!reopen&&document.body){reopen=document.createElement("button");reopen.type="button";reopen.className="sidebar-reopen-btn";reopen.setAttribute("aria-label","Tampilkan navigasi");reopen.title="Tampilkan navigasi";reopen.innerHTML=OPEN_ICON;reopen.addEventListener("click",function(){setCollapsed(false);});document.body.appendChild(reopen);}syncAria(ROOT.getAttribute("data-sidebar-collapsed")==="true");}if(readState())ROOT.setAttribute("data-sidebar-collapsed","true");if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",mount);}else{mount();}document.addEventListener("nav",mount);})();</script>`;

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

const outDir = process.argv[2];
if (!outDir || !fs.existsSync(outDir)) {
  console.error("Usage: node inject-sidebar-toggle.mjs <built-site-dir>");
  process.exit(1);
}

const htmlFiles = walkHtml(outDir);
let patched = 0;
let skipped = 0;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes(MARKER)) {
    skipped++;
    continue;
  }
  const headClose = content.search(/<\/head>/i);
  if (headClose === -1) {
    skipped++;
    continue;
  }
  const next =
    content.slice(0, headClose) + INLINE_SCRIPT + content.slice(headClose);
  fs.writeFileSync(file, next, "utf8");
  patched++;
}

if (patched === 0 && skipped === 0) {
  console.error(`No HTML files found in ${outDir}`);
  process.exit(1);
}
if (patched === 0) {
  console.error(`No HTML files were patched in ${outDir} (skipped=${skipped})`);
  process.exit(1);
}

console.log(`Injected sidebar toggle into ${patched} HTML file(s) (skipped=${skipped}).`);
