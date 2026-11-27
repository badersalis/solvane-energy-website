// Workaround for a Windows-only Next.js 16 static-export bug: segment prefetch files are
// named with path.replace(/\//g, ".") on a Windows path ("\"), so they land in nested
// folders (out/en/__next.$d$lang/__PAGE__.txt) instead of flat files
// (out/en/__next.$d$lang.__PAGE__.txt), and client navigation prefetches 404.
// Linux builds (GitHub Actions) are unaffected; this script is a no-op there.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let moved = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of filesUnder(p)) {
        const flat = `${name}.${relative(p, f).split(sep).join(".")}`;
        renameSync(f, join(dir, flat));
        moved++;
      }
      rmSync(p, { recursive: true, force: true });
    } else {
      walk(p);
    }
  }
}

if (process.platform === "win32") {
  walk(OUT);
  console.log(`fix-segments: flattened ${moved} segment files`);
}
