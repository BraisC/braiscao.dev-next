// Generates responsive WebP versions of the portfolio images into
// public/generated/portfolio, and the PWA manifest icons into
// public/generated/icons. Replaces gatsby-plugin-sharp / gatsby-plugin-manifest,
// since static export has no image optimization server.
// Runs before `dev` and `build`.
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import sharp from 'sharp';

// Keep in sync with PORTFOLIO_IMAGE_WIDTHS in src/lib/content.js.
const WIDTHS = [520, 600, 780, 900, 1040, 1200];
const QUALITY = 80;

const root = process.cwd();
const contentDir = path.join(root, 'src/content/portfolio');
const outDir = path.join(root, 'public/generated/portfolio');

await fs.mkdir(outDir, { recursive: true });

const slugs = (await fs.readdir(contentDir, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

let generated = 0;
for (const slug of slugs) {
  const dir = path.join(contentDir, slug);
  const { data } = matter(await fs.readFile(path.join(dir, 'data.mdx'), 'utf8'));
  if (!data.image) continue;

  const source = path.join(dir, data.image);
  const sourceMtime = (await fs.stat(source)).mtimeMs;

  for (const width of WIDTHS) {
    const target = path.join(outDir, `${slug}-${width}.webp`);
    const existing = await fs.stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= sourceMtime) continue;

    await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(target);
    generated += 1;
  }
}

// Manifest icons, from the same source as the favicon (src/app/icon.png).
// Keep in sync with src/app/manifest.js.
const ICON_SIZES = [192, 512];
const iconSource = path.join(root, 'src/app/icon.png');
const iconDir = path.join(root, 'public/generated/icons');
await fs.mkdir(iconDir, { recursive: true });
const iconMtime = (await fs.stat(iconSource)).mtimeMs;

for (const size of ICON_SIZES) {
  const target = path.join(iconDir, `icon-${size}.png`);
  const existing = await fs.stat(target).catch(() => null);
  if (existing && existing.mtimeMs >= iconMtime) continue;

  await sharp(iconSource).resize(size, size).png().toFile(target);
  generated += 1;
}

console.log(`build-images: ${generated} image(s) generated, ${slugs.length} project(s) checked`);
