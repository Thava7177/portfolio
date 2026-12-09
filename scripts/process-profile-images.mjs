import sharp from "sharp";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const assetDir = path.join(root, "asset");
const imagesOut = path.join(root, "public", "images");

// Hero photo (denim jacket, square source). Shown in the hero "feature inspector" card,
// the JSON-LD and the Open Graph image.
await sharp(path.join(assetDir, "thavam_image_2.png"))
  .resize({ width: 800, height: 800, fit: "cover" })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(imagesOut, "profile.jpg"));
console.log("profile: thavam_image_2.png -> public/images/profile.jpg");

// Vintage studio portrait (tall source). Shown as the film-style card in the About section.
await sharp(path.join(assetDir, "thavam_image_1.png"))
  .resize({ width: 640 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(imagesOut, "about-portrait.jpg"));
console.log("about: thavam_image_1.png -> public/images/about-portrait.jpg");
