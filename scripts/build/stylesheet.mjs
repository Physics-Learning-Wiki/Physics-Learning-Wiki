import { readFile, writeFile } from "node:fs/promises";

// Preserve authored selectors and comments. The checked output must be
// reproducible on Windows as well as on the Linux publishing host.
export async function publishStylesheet(module, name, check) {
  const src = new URL(`../${module}/styles/${name}.css`, import.meta.url);
  const dest = new URL(`../../docs/_static/css/${name}.css`, import.meta.url);
  const css = (await readFile(src, "utf8")).replace(/\r\n/g, "\n");
  if (!check) return writeFile(dest, css);
  if ((await readFile(dest, "utf8")).replace(/\r\n/g, "\n") !== css) {
    throw new Error(`Stale ${name}.css. Run corepack yarn ${module}:build`);
  }
}
