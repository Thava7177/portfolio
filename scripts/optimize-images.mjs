import sharp from "sharp";
import { mkdir } from "fs/promises";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const assetDir = path.join(root, "asset");
const certsOut = path.join(root, "public", "certificates");

await mkdir(certsOut, { recursive: true });

// profile.jpg / profile-about-light.jpg / profile-about-dark.jpg are
// generated separately by scripts/process-profile-images.mjs.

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
