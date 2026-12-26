import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
const serverEntry = pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href;
const { render } = await import(serverEntry);

const routes = [
  "/",
  "/early-learning-academy",
  "/firgrove-vet",
  "/puyallup-valley-pt",
  "/graham-family-dental",
  "/kellys-creature-comforts",
  "/grant-spangle-pt",
  "/basic-steps-learning",
  "/luck-dental-center",
  "/westside-dental",
];

function applyDocument(html, title, description) {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

for (const route of routes) {
  const { html, title, description } = render(route);
  const documentHtml = applyDocument(html, title, description);
  if (route === "/") {
    await writeFile(path.join(dist, "index.html"), documentHtml);
    continue;
  }
  const dir = path.join(dist, route.slice(1));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), documentHtml);
}

const fallback = applyDocument(
  render("/").html,
  "Small-Business AI Readiness Audits | Indescribable Peace Creations",
  "Small-business AI readiness audits and quick-win pilots by Forrest A. Rogers, Indescribable Peace Creations, Graham, WA.",
);
await writeFile(path.join(dist, "404.html"), fallback);

console.log(`Prerendered ${routes.length} routes.`);
