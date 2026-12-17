// Server-only content loading. Replaces Gatsby's GraphQL data layer:
// reads the MDX files directly at build time.
import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import sharp from 'sharp';
import { compileMDX } from 'next-mdx-remote/rsc';

import Bio from '@/components/About/components/Bio';
import Stack from '@/components/About/components/Stack';
import ModalText from '@/components/Portfolio/components/ModalText';

const CONTENT_DIR = path.join(process.cwd(), 'src/content');

// Keep in sync with WIDTHS in scripts/build-images.mjs.
const PORTFOLIO_IMAGE_WIDTHS = { small: [520, 780, 1040], big: [600, 900, 1200] };

async function renderMDX(source, components) {
  const { content } = await compileMDX({ source, components });
  return content;
}

export async function getAbout() {
  const source = await fs.readFile(path.join(CONTENT_DIR, 'about.mdx'), 'utf8');
  return renderMDX(source, { Bio, Stack });
}

function srcSet(slug, widths) {
  return widths.map((w) => `/generated/portfolio/${slug}-${w}.webp ${w}w`).join(', ');
}

async function getImage(slug, file) {
  const source = path.join(CONTENT_DIR, 'portfolio', slug, file);
  const { width, height } = await sharp(source).metadata();
  // Tiny blurred preview shown while the real image loads (Gatsby used traced SVGs).
  const preview = await sharp(source).resize(20).webp({ quality: 40 }).toBuffer();

  return {
    width,
    height,
    placeholder: `data:image/webp;base64,${preview.toString('base64')}`,
    small: {
      src: `/generated/portfolio/${slug}-${PORTFOLIO_IMAGE_WIDTHS.small[0]}.webp`,
      srcSet: srcSet(slug, PORTFOLIO_IMAGE_WIDTHS.small),
    },
    big: {
      src: `/generated/portfolio/${slug}-${PORTFOLIO_IMAGE_WIDTHS.big[0]}.webp`,
      srcSet: srcSet(slug, PORTFOLIO_IMAGE_WIDTHS.big),
    },
  };
}

export async function getProjects() {
  const portfolioDir = path.join(CONTENT_DIR, 'portfolio');
  const slugs = (await fs.readdir(portfolioDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const projects = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await fs.readFile(path.join(portfolioDir, slug, 'data.mdx'), 'utf8');
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title,
        stack: data.stack,
        link: data.link ?? null,
        repo: data.repo ?? null,
        number: data.number ?? null,
        image: data.image ? await getImage(slug, data.image) : null,
        content: await renderMDX(content, { ModalText }),
      };
    })
  );

  // Same as the old GraphQL query: only numbered projects, highest number first.
  return projects.filter((p) => p.number != null).sort((a, b) => b.number - a.number);
}
