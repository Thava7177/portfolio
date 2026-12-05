// Post-build fix for Next.js 16 static export prefetch files.
//
// `next build` with `output: "export"` writes route-segment prefetch payloads
// into nested folders, e.g.
//   out/blog/__next.blog/__PAGE__.txt
//   out/blog/<slug>/__next.blog/$d$slug/__PAGE__.txt
// but the client router requests them as flat, dot-joined file names:
//   /blog/__next.blog.__PAGE__.txt
//   /blog/<slug>/__next.blog.$d$slug.__PAGE__.txt
// On a static host (Netlify) those requests 404, so client-side navigation
// falls back to full page loads and logs console errors.
//
// This script copies every nested payload to its flat name. It runs
// automatically after `npm run build` (see the "postbuild" script).
import { copyFile, readdir, stat } from "fs/promises";
import path from "path";

const outDir = path.resolve(import.meta.dirname, "..", "out");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

try {
  await stat(outDir);
} catch {
  console.log("fix-export-prefetch: no out/ directory, skipping.");
  process.exit(0);
}

let copied = 0;
for (const file of await walk(outDir)) {
  if (!file.endsWith(".txt")) continue;
  const rel = path.relative(outDir, file).split(path.sep);
  // Find the first "__next.*" directory segment (not the file itself).
  const i = rel.findIndex((seg, idx) => idx < rel.length - 1 && seg.startsWith("__next."));
  if (i === -1) continue;
  const flatName = rel.slice(i).join(".").replace(/\.txt(?=\.)/g, "");
  const target = path.join(outDir, ...rel.slice(0, i), flatName);
  await copyFile(file, target);
  copied++;
}

console.log(`fix-export-prefetch: wrote ${copied} flattened prefetch file(s).`);
