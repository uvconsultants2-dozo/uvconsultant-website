/**
 * Resizes every photo in /photos into /public/images as WebP.
 * To change a picture, replace the file in /photos (same name) and run: npm run images
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [320, 640, 1080, 1600, 2048];
await mkdir("public/images", { recursive: true });

for (const file of await readdir("photos")) {
  const { name, ext } = path.parse(file);
  if (!/^\.(jpe?g|png|webp)$/i.test(ext)) continue;
  await Promise.all(
    WIDTHS.map((width) =>
      sharp(path.join("photos", file)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`public/images/${name}-${width}.webp`),
    ),
  );
  console.log(name);
}
