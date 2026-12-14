/**
 * Shared project extraction for SEO scripts (sitemap, JSON-LD, prerender).
 */
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   tagline: string,
 *   description: string,
 *   detailedAbout: string,
 *   tags: string[],
 *   specs: {label: string, value: string}[],
 *   changelogItems: string[],
 *   category: string,
 *   githubUrl: string,
 *   slug: string,
 *   coverImage: string,
 *   releaseDate: string,
 *   projectType: string,
 *   liveDemoUrl: string | null,
 *   hideGithubLinks: boolean,
 * }} SeoProject
 */

/**
 * Tolkar projektmetadata ur kalltext, sa att samma logik kan kora pa en
 * git-revision (for andringsdetektering) likval som pa arbetskatalogen.
 * @returns {SeoProject[]}
 */
export function parseSeoProjects(projectsSrc, imagesSrc) {
  /** @type {Record<string, string>} */
  const imgMap = {};
  for (const line of imagesSrc.split('\n')) {
    const keyMatch = line.match(/^\s+(\w+):\s*\[/);
    if (keyMatch) {
      const nextImg = imagesSrc
        .slice(imagesSrc.indexOf(line))
        .split('\n')
        .slice(0, 6)
        .map((l) => l.match(/'(https?:\/\/[^']+|\/images\/projects\/[^']+)'/)?.[1])
        .find(Boolean);
      if (nextImg) imgMap[keyMatch[1]] = nextImg;
    }
  }

  /** @type {SeoProject[]} */
  const projects = [];
  const blocks = projectsSrc.split(/\r?\n  \{\r?\n/);

  for (const chunk of blocks) {
    const id = chunk.match(/id:\s*'([^']+)'/)?.[1];
    const name = chunk.match(/name:\s*'([^']+)'/)?.[1];
    const tagline = chunk.match(/tagline:\s*'([^']+)'/)?.[1] ?? '';
    const description = chunk.match(/description:\s*'([^']+)'/)?.[1] ?? '';
    const detailedAbout = chunk.match(/detailedAbout:\s*'([^']+)'/)?.[1] ?? '';
    const category = chunk.match(/category:\s*'([^']+)'/)?.[1];
    const githubUrl = chunk.match(/githubUrl:\s*'([^']+)'/)?.[1];
    const releaseDate = chunk.match(/releaseDate:\s*'([^']+)'/)?.[1] ?? '';
    const projectType = chunk.match(/projectType:\s*'([^']+)'/)?.[1] ?? 'downloadable';
    const liveDemoUrl = chunk.match(/liveDemoUrl:\s*'([^']+)'/)?.[1] ?? null;
    const hideGithubLinks = /hideGithubLinks:\s*true/.test(chunk);
    const imgKey = chunk.match(/PROJECT_IMAGES\.(\w+)/)?.[1];

    if (!id || !name || !category || !githubUrl) continue;

    const tags = [...(chunk.match(/tags:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map(
      (m) => m[1],
    );

    const specsBlock = chunk.match(/specs:\s*\[([\s\S]*?)\n    \],/)?.[1] ?? '';
    const specs = [...specsBlock.matchAll(/label:\s*'([^']+)',\s*value:\s*'([^']+)'/g)].map((m) => ({
      label: m[1],
      value: m[2],
    }));

    const changelogItems = [...chunk.matchAll(/items:\s*\[([^\]]*)\]/g)]
      .flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]))
      .slice(0, 6);

    const repoName = githubUrl.replace(/\/+$/, '').split('/').pop() ?? id;
    const rawSlug = repoName.replace(/[-_]/g, '').toLowerCase();
    const slug = rawSlug === 'secretpromts' ? 'secretprompts' : rawSlug;
    let coverImage = imgKey ? imgMap[imgKey] : undefined;
    if (coverImage && coverImage.startsWith('/')) {
      coverImage = `https://nrnworld.one${coverImage}`;
    }
    if (!coverImage) {
      coverImage = 'https://nrnworld.one/og-image.png';
    }

    projects.push({
      id,
      name,
      tagline,
      description,
      detailedAbout,
      tags,
      specs,
      changelogItems,
      category,
      githubUrl,
      slug,
      coverImage,
      releaseDate,
      projectType,
      liveDemoUrl,
      hideGithubLinks,
    });
  }

  return projects;
}

/** @returns {SeoProject[]} */
export function loadSeoProjects() {
  return parseSeoProjects(
    readFileSync(join(root, 'src/data/projectsData.ts'), 'utf8'),
    readFileSync(join(root, 'src/data/projectImages.ts'), 'utf8'),
  );
}

export const SITE = {
  origin: 'https://nrnworld.one',
  name: 'nRnWorld',
  defaultTitle: 'nRnWorld - Project Hub & Direct Downloads',
  defaultDescription:
    'Official software repository and direct downloads hub for Windows utilities, AI agents, audio engines, and tools created by nRnWorld (@nRn-World).',
  defaultImage: 'https://nrnworld.one/og-image.png',
  githubOrg: 'https://github.com/nRn-World',
};
