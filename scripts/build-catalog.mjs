#!/usr/bin/env node
/**
 * Build the GitFilmes catalog from IMDb's official non-commercial TSV datasets.
 * Usage: node scripts/build-catalog.mjs
 * Output stays local; never commit or publish catalogo.local.json.
 * Requires Node.js 20+. Downloads three daily IMDb files and writes a private local JSON file.
 * IMDb dataset terms: personal/non-commercial use only; see https://www.imdb.com/interfaces/
 */
import { createReadStream, createWriteStream, existsSync, mkdirSync, renameSync, unlinkSync } from "node:fs";
import { createGunzip } from "node:zlib";
import { createInterface } from "node:readline";
import { pipeline } from "node:stream/promises";

const BASE = "https://datasets.imdbws.com";
const DATA = new URL("../.imdb-data/", import.meta.url);
const OUT = new URL("../catalogo.local.json", import.meta.url);
const categories = {
  "Ação": "Action",
  "Animação": "Animation",
  "Crime / Policial": "Crime",
  "Documentário": "Documentary",
  "Drama": "Drama",
  "Ficção científica": "Sci-Fi",
  "Guerra": "War",
  "Suspense / Thriller": "Thriller",
  "Terror": "Horror"
};
const files = ["title.basics.tsv.gz", "title.ratings.tsv.gz", "title.akas.tsv.gz"];
mkdirSync(DATA, { recursive: true });

async function download(name) {
  const path = new URL(name, DATA);
  if (existsSync(path)) return path;
  const tempPath = new URL(name + ".part", DATA);
  console.log("Baixando", name);
  try {
    const response = await fetch(`${BASE}/${name}`);
    if (!response.ok || !response.body) throw new Error(`Download falhou: ${name} HTTP ${response.status}`);
    await pipeline(response.body, createWriteStream(tempPath));
    renameSync(tempPath, path);
    return path;
  } catch (error) {
    if (existsSync(tempPath)) unlinkSync(tempPath);
    throw error;
  }
}
async function* rows(path) {
  const input = createReadStream(path).pipe(createGunzip());
  const rl = createInterface({ input, crlfDelay: Infinity });
  let first = true;
  for await (const line of rl) {
    if (first) { first = false; continue; }
    if (line) yield line.split("\t");
  }
}
const [basicsPath, ratingsPath, akasPath] = await Promise.all(files.map(download));

console.log("Indexando notas e votos IMDb...");
const ratings = new Map();
for await (const [id, rating, votes] of rows(ratingsPath)) {
  if (rating && rating !== "\\N") ratings.set(id, { imdb: Number(rating), imdbVotes: Number(votes) || 0 });
}

console.log("Indexando títulos localizados no Brasil...");
const brazilTitles = new Map();
for await (const [id, , title, region, , types] of rows(akasPath)) {
  if (region !== "BR" || !title || title === "\\N") continue;
  const current = brazilTitles.get(id);
  const preferred = (types || "").includes("imdbDisplay");
  if (!current || preferred) brazilTitles.set(id, { title, preferred });
}

const top = Object.fromEntries(Object.keys(categories).map(name => [name, []]));
console.log("Selecionando longas por gênero...");
for await (const row of rows(basicsPath)) {
  const [id, type, primaryTitle, originalTitle, isAdult, year, , runtime, genres] = row;
  if (type !== "movie" || isAdult !== "0" || !year || year === "\\N" || !genres || genres === "\\N") continue;
  const score = ratings.get(id);
  if (!score || score.imdbVotes < 1000) continue;
  const genreSet = new Set(genres.split(","));
  for (const [label, imdbGenre] of Object.entries(categories)) {
    if (!genreSet.has(imdbGenre)) continue;
    const list = top[label];
    list.push({
      id, title: brazilTitles.get(id)?.title || primaryTitle, originalTitle: originalTitle === "\\N" ? primaryTitle : originalTitle,
      year: Number(year), imdb: score.imdb, imdbVotes: score.imdbVotes,
      imdbId: id, genres: [label], status: "pending",
      synopsis: "", runtimeMinutes: runtime && runtime !== "\\N" ? Number(runtime) : null
    });
    if (list.length > 250) {
      list.sort((a, b) => b.imdb - a.imdb || b.imdbVotes - a.imdbVotes);
      list.length = 100;
    }
  }
}
for (const list of Object.values(top)) list.sort((a, b) => b.imdb - a.imdb || b.imdbVotes - a.imdbVotes);

const unique = new Map();
for (const [genre, list] of Object.entries(top)) {
  for (const movie of list.slice(0, 100)) {
    const existing = unique.get(movie.imdbId);
    if (existing) existing.genres.push(genre);
    else unique.set(movie.imdbId, { ...movie, genres: [genre] });
  }
}
const result = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  source: "IMDb Non-Commercial Datasets (title.basics + title.ratings + title.akas)",
  sourceUrl: "https://datasets.imdbws.com/",
  note: "Notas e votos refletem o snapshot diário do IMDb. Disponibilidade de streaming no Brasil não é fornecida por estes datasets.",
  categoryCounts: Object.fromEntries(Object.entries(top).map(([name, list]) => [name, Math.min(100, list.length)])),
  categories: Object.fromEntries(Object.entries(top).map(([name, list]) => [name, list.slice(0, 100).map(m => m.imdbId)])),
  movies: [...unique.values()]
};
await import("node:fs/promises").then(fs => fs.writeFile(OUT, JSON.stringify(result)));
console.log("Arquivo local gerado (NÃO publicar no GitHub):", OUT.pathname);
console.log("Posições por categoria:", result.categoryCounts);
if (Object.values(result.categoryCounts).some(n => n < 100)) {
  console.warn("ATENÇÃO: pelo menos uma categoria ainda não atingiu 100 títulos com >= 1.000 votos.");
  process.exitCode = 2;
}
