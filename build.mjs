// Merakit dist/ dari src/template.html + content/*.json. Dijalankan Netlify setiap ada perubahan.
// Isi yang salah menghentikan build, sehingga web yang sedang tayang tidak ikut rusak.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const read = f => readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); };

const data = {};
for (const f of readdirSync("content")) if (f.endsWith(".json")) data[f.slice(0, -5)] = JSON.parse(read(`content/${f}`));

/* ---------- Karya ---------- */
const media = (p, what) => {
  need(typeof p === "string" && p.startsWith("/media/") && existsSync(`public${p}`), `${what}: file tidak ditemukan (${p || "kosong"})`);
  return encodeURI(p || "");
};
need(data.karya.daftar?.length > 0, "Karya: minimal satu video");
const works = (data.karya.daftar ?? []).map(k => {
  const at = `Karya "${k.judul}"`;
  need(/^https:\/\//.test(k.link ?? ""), `${at}: link harus diawali https://`);
  const video = media(k.video, `${at}, video`);
  return { t: k.judul ?? "", c: k.jenis ?? "", dur: k.durasi ?? "", url: k.link, video, poster: media(k.cover, `${at}, cover`), prev: k.cuplikan ? media(k.cuplikan, `${at}, cuplikan`) : video };
});
data.karyaJson = JSON.stringify(works, null, 2).replace(/</g, "\\u003c");

data.url = process.env.URL ?? ""; // alamat web, diisi Netlify

/* ---------- Layanan ---------- */
const ART = {
  reels: '<div class="art a-cap" aria-hidden="true"><div class="frame"><img src="img/buaya.webp" alt=""><b>Tahan</b><b>dulu,</b><b>jangan</b><b>scroll!</b></div></div>',
  youtube: '<div class="art a-yt" aria-hidden="true"><div class="frame"><i></i><i></i><u></u></div></div>',
  iklan: '<div class="art a-ad" aria-hidden="true"><div class="frame"><b>Promo</b></div></div>',
  "3d": '<div class="art a-3d" aria-hidden="true"><div class="cube"><i>D</i><i>F</i><i>D</i><i>F</i><i></i><i></i></div></div>',
};
for (const l of data.layanan.daftar) { l.art = ART[l.gambar]; need(l.art, `Layanan "${l.nama}": gambar tidak dikenal`); }

/* ---------- Lainnya ---------- */
need(data.hero.kata?.length > 0, "Hero: minimal satu kata berganti");
need(data.alur.langkah?.length === 4, "Alur kerja harus 4 langkah");
const k = data.kontak;
k.wa = String(k.whatsapp ?? "").replace(/\D/g, "").replace(/^0/, "62");
need(/^62\d{8,13}$/.test(k.wa), "Kontak: nomor WhatsApp tidak valid");
k.instagram = String(k.instagram ?? "").trim().replace(/^@/, "");
need(/^[\w.]+$/.test(k.instagram), "Kontak: username Instagram tidak valid");
need(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(k.email ?? ""), "Kontak: email tidak valid");

if (errors.length) { console.error("Isi web belum benar:\n- " + errors.join("\n- ")); process.exit(1); }

/* ---------- Template: {{a.b}} aman-HTML, {{{a}}} mentah, {{#a}}...{{/a}} daftar atau "jika ada" ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const get = (path, stack) => {
  if (path === ".") return stack[0];
  const [head, ...rest] = path.split(".");
  const scope = stack.find(x => x !== null && typeof x === "object" && head in x);
  return rest.reduce((v, key) => v?.[key], scope?.[head]);
};
const render = (tpl, stack) => tpl
  .replace(/\{\{#([\w.@]+)\}\}([\s\S]*?)\{\{\/\1\}\}/g, (_, path, inner) => {
    const v = get(path, stack);
    if (Array.isArray(v)) return v.map((x, i) => render(inner, [x, { "@index": i, "@odd": i % 2, "@first": i === 0 }, ...stack])).join("");
    return v ? render(inner, stack) : "";
  })
  .replace(/\{\{\{([\w.@]+)\}\}\}|\{\{([\w.@]+)\}\}/g, (_, raw, safe) => raw ? get(raw, stack) ?? "" : esc(get(safe, stack) ?? ""));

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/index.html", render(read("src/template.html"), [data]));

/* Nama repo untuk halaman admin diambil dari Netlify, jadi tidak perlu ditulis tangan. */
const repo = (process.env.REPOSITORY_URL ?? "").match(/github\.com[/:]([^/]+\/[^/]+?)(?:\.git)?$/)?.[1];
if (process.env.NETLIFY && !repo) { console.error("Project Netlify belum tersambung ke repo GitHub."); process.exit(1); }
writeFileSync("dist/admin/config.yml", read("public/admin/config.yml").replace("__REPO__", repo ?? "lokal/lokal").replace("__BRANCH__", process.env.BRANCH ?? "main"));
console.log(`Selesai: ${works.length} karya, repo ${repo ?? "(lokal)"}`);
