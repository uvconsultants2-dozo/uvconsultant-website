/** Builds the 1200x630 social sharing image from the skyline photo and the logo. Run: npm run images */
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const logo = await sharp(await readFile("public/brand/uv-logo-light.svg"), { density: 300 }).resize({ width: 620 }).toBuffer();
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g"><stop stop-color="#101B2B" stop-opacity=".97"/><stop offset=".55" stop-color="#101B2B" stop-opacity=".8"/><stop offset="1" stop-color="#101B2B" stop-opacity=".1"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="80" y="430" width="90" height="4" fill="#38D6B0"/></svg>`);
await sharp("photos/skyline.webp").resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: shade }, { input: logo, left: 80, top: 230 }])
  .jpeg({ quality: 86 }).toFile("public/images/og.jpg");
console.log("og.jpg");
