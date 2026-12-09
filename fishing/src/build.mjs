/* Builds fishing/index.html from fishing/src (no dependencies): node fishing/src/build.mjs (from the repo root or anywhere).
   Adapted from github.com/SCLim999/fishing123 scripts/build.mjs: only the single-file page is built (the multiplayer server is
   not part of Momo's copy), and client/momo.js — Momo's 钓答案 learning layer — is added after storage.js. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src  = path.dirname(fileURLToPath(import.meta.url));
const out  = path.resolve(src, "..", "index.html");
const read = rel => fs.readFileSync(path.join(src, rel), "utf8");

const strip = s => s
  .replace(/^import[\s\S]*?from\s+["'][^"']+["'];?\r?\n?/gm, "")
  .replace(/^export\s+\{[^}]*\};?\r?\n?/gm, "")
  .replace(/^export\s+/gm, "");

const js = [
  "// ── shared/catalog.mjs ──\n" + strip(read("shared/catalog.mjs")),
  read("client/i18n.js"),
  read("client/storage.js"),
  read("client/momo.js"),
  read("client/audio.js"),
  read("client/art.js"),
  read("client/engine.js"),
  read("client/net.js"),
  read("client/ui.js"),
].map(s => s.trim()).join("\n\n");

const html = read("client/template.html")
  .replace("/*__INLINE_CSS__*/", () => read("client/styles.css").trim())
  .replace("/*__INLINE_JS__*/", () => js.split(/\r?\n/).map(l => (l ? "  " + l : "")).join("\n"));

fs.writeFileSync(out, html, "utf8");
console.log(`Built ${path.relative(process.cwd(), out) || out} (${Buffer.byteLength(html)} bytes).`);
