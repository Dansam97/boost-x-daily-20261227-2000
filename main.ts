// Boost-X 20261227 — validator POSTS.json.
// Membaca daftar URL post X peserta, memvalidasinya, lalu menyalin
// file apa adanya ke direktori output untuk grader make.fun.
// Node 22, stdlib saja, tanpa network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const sourcePath = join(botDir, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  console.error(`POSTS.json tidak ditemukan di ${sourcePath}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  console.error("POSTS.json bukan JSON yang valid");
  process.exit(1);
}

if (
  parsed === null ||
  typeof parsed !== "object" ||
  Array.isArray(parsed) ||
  Object.keys(parsed).some((key) => key !== "posts")
) {
  console.error('POSTS.json harus berbentuk {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length > 4) {
  console.error("posts harus array berisi maksimal 4 URL");
  process.exit(1);
}

const seen = new Set<string>();
let author: string | undefined;
for (const [index, post] of posts.entries()) {
  if (typeof post !== "string" || post.trim() === "") {
    console.error(`posts[${index}] harus string URL tidak kosong`);
    process.exit(1);
  }
  let url: URL;
  try {
    url = new URL(post.trim());
  } catch {
    console.error(`posts[${index}] bukan URL valid: ${post}`);
    process.exit(1);
  }
  const hostOk = /(^|\.)(x\.com|twitter\.com)$/.test(url.hostname);
  const match = url.pathname.match(/^\/([^/]+)\/status\/(\d+)\/?$/);
  if (
    url.protocol !== "https:" ||
    !hostOk ||
    !match ||
    url.username ||
    url.password ||
    url.port
  ) {
    console.error(`posts[${index}] harus URL status https://x.com/... : ${post}`);
    process.exit(1);
  }
  // Semua post harus dari satu akun peserta yang sama, bukan @makefunai,
  // bukan placeholder template, dan tidak boleh ada status yang diulang.
  const handle = match[1].toLowerCase();
  if (handle === "makefunai" || handle === "<handle>") {
    console.error(`posts[${index}] bukan post peserta yang valid: ${post}`);
    process.exit(1);
  }
  if (author === undefined) author = handle;
  if (handle !== author) {
    console.error(`posts[${index}] dari akun berbeda (@${handle} vs @${author})`);
    process.exit(1);
  }
  if (seen.has(match[2])) {
    console.error(`posts[${index}] mengulang status ${match[2]}`);
    process.exit(1);
  }
  seen.add(match[2]);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`OK: ${posts.length} post valid, POSTS.json disalin ke ${outDir}`);
