import sharp from "sharp";
import { mkdir } from "fs/promises";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const assetDir = path.join(root, "asset");
const imagesOut = path.join(root, "public", "images");
const certsOut = path.join(root, "public", "certificates");

await mkdir(imagesOut, { recursive: true });
await mkdir(certsOut, { recursive: true });

const profileShots = [
  {
    src: "Thava prof photo.jpg",
    out: path.join(imagesOut, "profile.jpg"),
    width: 800,
    quality: 85,
  },
  {
    src: "Thava casual.jpg",
    out: path.join(imagesOut, "profile-about.jpg"),
    width: 900,
    quality: 82,
  },
];

const certificates = [
  {
    src: "sql_basic certificate_page-0001.jpg",
    out: path.join(certsOut, "hackerrank-sql.jpg"),
  },
  {
    src: "Thavamurugan certificates_page-0007.jpg",
    out: path.join(certsOut, "hardware-networking.jpg"),
  },
  {
    src: "IMG_20250216_232120.jpg",
    out: path.join(certsOut, "programming-c.jpg"),
  },
  {
    src: "Thavamurugan certificates_page-0002.jpg",
    out: path.join(certsOut, "programming-techniques.jpg"),
  },
  {
    src: "Thavamurugan certificates_page-0004.jpg",
    out: path.join(certsOut, "desktop-publishing.jpg"),
  },
  {
    src: "Thavamurugan certificates_page-0003.jpg",
    out: path.join(certsOut, "iot-workshop.jpg"),
  },
  {
    src: "Thavamurugan certificates_page-0008.jpg",
    out: path.join(certsOut, "bsc-degree.jpg"),
  },
];

for (const shot of profileShots) {
  const input = path.join(assetDir, shot.src);
  await sharp(input)
    .rotate()
    .resize({ width: shot.width, withoutEnlargement: true })
    .jpeg({ quality: shot.quality, mozjpeg: true })
    .toFile(shot.out);
  console.log(`profile: ${shot.src} -> ${path.relative(root, shot.out)}`);
}

for (const cert of certificates) {
  const input = path.join(assetDir, cert.src);
  await sharp(input)
    .rotate()
    .resize({ width: 1100, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(cert.out);
  console.log(`cert: ${cert.src} -> ${path.relative(root, cert.out)}`);
}

console.log("Done.");
