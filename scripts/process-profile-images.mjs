import sharp from "sharp";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");
const assetDir = path.join(root, "asset");
const imagesOut = path.join(root, "public", "images");

// Hero photo: light lavender-white studio background (#f8f3f8).
// Crop a tight head-and-shoulders square (the source has a lot of empty
// headroom) for the hero's circular avatar frame.
const profileSrc = path.join(assetDir, "profile-source.png");
const CROP_SIZE = 1200;
const CROP_LEFT = 316; // centered on the subject (x 402-1430)
const CROP_TOP = 708; // ~7% headroom above the hairline (y starts at 788)

await sharp(profileSrc)
  .extract({ left: CROP_LEFT, top: CROP_TOP, width: CROP_SIZE, height: CROP_SIZE })
  .resize({ width: 800 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(imagesOut, "profile.jpg"));
console.log("profile: profile-source.png -> public/images/profile.jpg");

console.log("Done.");
