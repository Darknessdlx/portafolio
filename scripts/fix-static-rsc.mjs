import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'out');

/**
 * Next.js 16 static export on Windows emits nested `__next.*` segment
 * directories (e.g. `out/contact/__next.contact/__PAGE__.txt` or
 * `out/work/docops-copilot/__next.work/$d$slug/__PAGE__.txt`), while the
 * client App Router prefetches flat dot-separated paths
 * (`__next.contact.__PAGE__.txt`, `__next.work.$d$slug.__PAGE__.txt`).
 *
 * This script copies every nested `.txt` segment inside any `__next.*`
 * directory to its flat dot-separated sibling path while keeping the
 * original files intact. On POSIX builds where files are already flat,
 * no `__next.*` directories exist and this script is a fast no-op.
 */
function flattenNextDirectory(routeDir, nextDirName) {
  const nextDirPath = path.join(routeDir, nextDirName);
  let copiedCount = 0;

  function walkNested(currentDir, segments) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walkNested(fullPath, [...segments, entry.name]);
      } else if (entry.isFile() && entry.name.endsWith('.txt')) {
        const flatFileName = [...segments, entry.name].join('.');
        const targetPath = path.join(routeDir, flatFileName);
        fs.copyFileSync(fullPath, targetPath);
        copiedCount += 1;
      }
    }
  }

  walkNested(nextDirPath, [nextDirName]);
  return copiedCount;
}

function walkOutDir(currentDir) {
  let totalCopied = 0;
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith('__next.')) {
      totalCopied += flattenNextDirectory(currentDir, entry.name);
    } else if (entry.name !== '_next') {
      totalCopied += walkOutDir(path.join(currentDir, entry.name));
    }
  }

  return totalCopied;
}

if (!fs.existsSync(OUT_DIR)) {
  console.warn('[fix-static-rsc] Output directory "out/" not found; skipping.');
  process.exit(0);
}

const copied = walkOutDir(OUT_DIR);
console.log(
  `[fix-static-rsc] Flattened ${copied} static RSC segment file(s) in out/.`
);
