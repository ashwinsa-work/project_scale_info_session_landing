// Copies a finished build (dist/) into a folder a static host serves as-is,
// such as the root of a GitHub Pages branch: index.html and assets/ are
// replaced, site-settings.json and environment.json there are left alone.
//   node scripts/release.mjs <site folder>
import { cpSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const site = resolve(process.argv[2] ?? "..");
if (!existsSync("dist/index.html")) {
  console.error("dist/ is missing: run npm run build first");
  process.exit(1);
}
rmSync(join(site, "assets"), { recursive: true, force: true });
cpSync("dist/assets", join(site, "assets"), { recursive: true });
cpSync("dist/index.html", join(site, "index.html"));
console.log(`released to ${site}`);
