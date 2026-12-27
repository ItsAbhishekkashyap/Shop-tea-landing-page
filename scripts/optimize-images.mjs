import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const sources = {
  twilight: "Gemini_Generated_Image_a4fd52b2d834955d.png",
  evening: "Gemini_Generated_Image_a394d4d7cc138bfd.png",
  showcase: "Gemini_Generated_Image_1e3c834f899d6781.png",
  hearth: "Gemini_Generated_Image_33765168c695ec53.png",
  emblem: "Gemini_Generated_Image_b8a48c954edb281c.png",
  daylight: "WhatsApp Image 2026-12-26 at 11.13.30 PM.jpeg",
  menucard: "WhatsApp Image 2026-12-26 at 10.59.07 PM.jpeg",
};

await mkdir("public/images", { recursive: true });
for (const [name, file] of Object.entries(sources)) {
  await sharp(file).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/${name}.webp`);
  await sharp(file).resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 88 }).toFile(`public/images/${name}-full.webp`);
}
await sharp(sources.twilight).resize(1200, 630).jpeg({ quality: 82 }).toFile("public/images/share.jpg");
console.log("Images ready");
