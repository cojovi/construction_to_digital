import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

// The runtime and the deployment adapter set Vary independently in 16.3.4.
// Keep both fixes version-checked and reassess them on every Next upgrade.
const require = createRequire(import.meta.url);
const packagePath = require.resolve("next/package.json");
const { version } = JSON.parse(await readFile(packagePath, "utf8"));
if (version !== "16.3.4") {
  throw new Error(`Review the Next.js Vary compatibility patch for Next ${version} before installing.`);
}

const patches = [
  {
    // next start must preserve the response headers set by src/proxy.ts.
    file: "templates/app-page-runtime.js",
    original: "res.setHeader('Vary', varyHeader);",
    patched: "res.appendHeader('Vary', varyHeader); // c2d: preserve negotiated response variants",
  },
  {
    // Vercel uses rsc.varyHeader for prerendered HTML and Flight responses.
    // Extend the template so Next still supplies all its own router fields.
    file: "generate-routes-manifest.js",
    original: 'varyHeader: `${',
    patched: 'varyHeader: `Accept, Accept-Encoding, ${',
  },
].flatMap((patch) => ["dist/build", "dist/esm/build"].map((dir) => ({
  ...patch, file: join(dir, patch.file),
})));

// Validate all targets before changing either. Repeated installs are harmless.
const targets = await Promise.all(patches.map(async ({ file, original, patched }) => {
  const path = join(dirname(packagePath), file);
  const source = await readFile(path, "utf8");
  const applied = source.split(patched).length - 1;
  const pending = source.split(original).length - 1;
  if (applied + pending !== 1) {
    throw new Error(`Next.js Vary patch target changed: ${file}. Review instead of silently skipping it.`);
  }
  if (applied) return { path, source, changed: false };
  return { path, source: source.replace(original, patched), changed: true };
}));
for (const target of targets) {
  if (target.changed) await writeFile(target.path, target.source);
}
console.log("Next.js Vary compatibility patch verified (16.3.4).");
