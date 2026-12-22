import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const clientDirectory = join(projectRoot, "client");
const publicDirectory = join(clientDirectory, "public");
const sitemapPath = join(publicDirectory, "sitemap.xml");
const servicePages = JSON.parse(
  readFileSync(join(clientDirectory, "src", "data", "service-pages.json"), "utf8"),
);
const urls = [
  "https://www.alamanatech.com/",
  ...servicePages.map((page) => `https://www.alamanatech.com/${page.slug}/`),
];
const entries = urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

mkdirSync(publicDirectory, { recursive: true });
writeFileSync(sitemapPath, sitemap, "utf8");
console.log(`Wrote ${sitemapPath}`);
