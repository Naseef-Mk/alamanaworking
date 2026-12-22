import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const servicePages = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, "client", "src", "data", "service-pages.json"), "utf8"),
);
const pageInputs = Object.fromEntries(
  servicePages.map((page: { slug: string }) => [
    page.slug,
    path.resolve(import.meta.dirname, "client", page.slug, "index.html"),
  ]),
);

export default defineConfig({
  plugins: [react()],
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, "client", "index.html"),
        ...pageInputs,
      },
    },
  },
  server: {
    port: 3000,
    strictPort: false,
    host: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
