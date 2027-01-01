// Resizes the photos the site uses into public/img/ as WebP (gitignored).
// Only referenced photos are published, so removed people stay unpublished.
import { mkdir, stat } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";
import { testimonials } from "../src/data/site.js";
import { leadershipTeam, sectionLeads, generalTeam, advisoryBoard } from "../src/data/team.js";

const members = [...leadershipTeam, ...sectionLeads, ...generalTeam, ...advisoryBoard];
const photos = new Set([
  ...members.filter((m) => m.photo).map((m) => `staff/${m.photo}`),
  ...testimonials.filter((t) => t.photo).map((t) => t.photo),
]);

const mtime = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

await Promise.all(
  [...photos].map(async (photo) => {
    const from = `src/assets/${photo}`;
    const to = `public/img/${photo}.webp`;
    if ((await mtime(to)) > (await mtime(from))) return;
    await mkdir(dirname(to), { recursive: true });
    await sharp(from).rotate().resize({ width: 560, withoutEnlargement: true }).webp({ quality: 78 }).toFile(to);
  })
);
