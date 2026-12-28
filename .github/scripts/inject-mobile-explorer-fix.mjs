import fs from "node:fs";
import path from "node:path";

const MARKER = "data-mobile-explorer-fix";

const INLINE_SCRIPT = `<script type="application/javascript" data-persist="true" ${MARKER}>(function(){if(window.__mobileExplorerFixInstalled||!window.matchMedia)return;window.__mobileExplorerFixInstalled=true;var mq=window.matchMedia("(max-width: 800px)");var desktopState=new WeakMap();function setExpanded(ex,expanded){var t=ex.querySelectorAll(".explorer-toggle");for(var i=0;i<t.length;i++)t[i].setAttribute("aria-expanded",expanded?"true":"false");}function collapseWithoutFlash(ex){var c=ex.querySelector(".explorer-content");var hadOpen=!ex.classList.contains("collapsed");var prev="";if(c&&hadOpen){prev=c.style.transition;c.style.transition="none";}ex.classList.add("collapsed");setExpanded(ex,false);if(c&&hadOpen){void window.getComputedStyle(c).transform;c.style.transition=prev;}}function isMobileExplorer(ex){return !ex.classList.contains("desktop-only")&&!!ex.querySelector(".mobile-explorer");}function collapseMobileExplorers(){if(!mq.matches)return;var list=document.querySelectorAll(".explorer");for(var i=0;i<list.length;i++){if(isMobileExplorer(list[i]))collapseWithoutFlash(list[i]);}document.documentElement.classList.remove("mobile-no-scroll");}function handleViewportChange(e){var list=document.querySelectorAll(".explorer");if(e.matches){for(var i=0;i<list.length;i++){var ex=list[i];if(!isMobileExplorer(ex))continue;desktopState.set(ex,ex.classList.contains("collapsed"));collapseWithoutFlash(ex);}document.documentElement.classList.remove("mobile-no-scroll");}else{document.documentElement.classList.remove("mobile-no-scroll");for(var j=0;j<list.length;j++){var ex2=list[j];if(!isMobileExplorer(ex2))continue;var shouldCollapse=desktopState.has(ex2)?desktopState.get(ex2):false;ex2.classList.toggle("collapsed",shouldCollapse);setExpanded(ex2,!shouldCollapse);}}}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",collapseMobileExplorers);}else{collapseMobileExplorers();}document.addEventListener("nav",collapseMobileExplorers);document.addEventListener("render",function(){if(!mq.matches)return;var list=document.querySelectorAll(".explorer");for(var i=0;i<list.length;i++){var ex=list[i];if(!isMobileExplorer(ex))continue;var mb=ex.querySelector(".mobile-explorer");if(mb&&mb.getAttribute("aria-expanded")!=="true"){collapseWithoutFlash(ex);document.documentElement.classList.remove("mobile-no-scroll");}}});if(typeof mq.addEventListener==="function"){mq.addEventListener("change",handleViewportChange);}else if(typeof mq.addListener==="function"){mq.addListener(handleViewportChange);}})();</script>`;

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
  console.error(`Usage: node inject-mobile-explorer-fix.mjs <built-site-dir>`);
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

console.log(`Injected mobile explorer fix into ${patched} HTML file(s) (skipped=${skipped}).`);
