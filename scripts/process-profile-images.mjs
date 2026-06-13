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

// About section photos: 2048x2048 squares, themed to match light/dark
// mode. Crop to 4:5 to match the about section's aspect-[4/5] frame.
const aboutShots = [
  { src: "profile-about-light-source.png", out: "profile-about-light.jpg" },
  { src: "profile-about-dark-source.png", out: "profile-about-dark.jpg" },
];

for (const shot of aboutShots) {
  await sharp(path.join(assetDir, shot.src))
    .resize({ width: 900, height: 1125, fit: "cover", position: "centre" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join(imagesOut, shot.out));
  console.log(`about: ${shot.src} -> public/images/${shot.out}`);
}

console.log("Done.");
