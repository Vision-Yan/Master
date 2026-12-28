import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { navLinks, pageContent, portfolio, projects, siteConfig, socials } from '../src/api.js';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.MAGNETO_DATA_DIR
  ? path.resolve(process.env.MAGNETO_DATA_DIR)
  : path.join(SERVER_DIR, 'data');
const CONTENT_FILE = process.env.MAGNETO_DATA_DIR
  ? path.join(DATA_DIR, 'site-content.json')
  : path.resolve(SERVER_DIR, '../src/content.json');
const MAX_TEXT = 4000;
const MAX_SHORT_TEXT = 180;
const MAX_ARRAY = 60;
const COLLECTIONS = new Set(['projects', 'portfolio', 'navLinks', 'socials']);

const gallerySeed = portfolio.map(item => item.gallery || []);

const clone = value => JSON.parse(JSON.stringify(value));
const text = (value, max = MAX_TEXT, fallback = '') => {
  const result = String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, '').trim();
  return Array.from(result).slice(0, max).join('') || fallback;
};
const list = (value, max = MAX_ARRAY) => Array.isArray(value) ? value.slice(0, max) : [];
const safeUrl = (value, fallback = '') => {
  const candidate = text(value, 1000);
  if (candidate.startsWith('#') || candidate.startsWith('mailto:')) return candidate;
  if (candidate.startsWith('/') && !candidate.startsWith('//')) return candidate;
  try {
    const url = new URL(candidate);
    return url.protocol === 'https:' ? url.toString() : fallback;
  } catch {
    return fallback;
  }
};
const safeGradient = value => /^linear-gradient\([^<>{};]{1,180}\)$/i.test(String(value || ''))
  ? String(value)
  : 'linear-gradient(135deg,#7c8bff,#27e0ff)';
const slug = value => text(value, 70).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';

function normalizeLines(value, fallback) {
  const lines = list(value, 8).map(item => text(item, MAX_SHORT_TEXT)).filter(Boolean);
  return lines.length ? lines : clone(fallback);
}

function normalizeStats(value, fallback) {
  const stats = list(value, 12).map(item => ({
    value: text(item?.value, 30),
    label: text(item?.label, MAX_SHORT_TEXT)
  })).filter(item => item.value || item.label);
  return stats.length ? stats : clone(fallback);
}

function normalizePageContent(value = {}) {
  const source = value && typeof value === 'object' ? value : {};
  const defaults = pageContent;
  return {
    hero: {
      availability: text(source.hero?.availability, MAX_SHORT_TEXT, defaults.hero.availability),
      titleLines: normalizeLines(source.hero?.titleLines, defaults.hero.titleLines),
      description: text(source.hero?.description, MAX_TEXT, defaults.hero.description),
      meta: normalizeLines(source.hero?.meta, defaults.hero.meta)
    },
    about: {
      index: text(source.about?.index, MAX_SHORT_TEXT, defaults.about.index),
      titleLines: normalizeLines(source.about?.titleLines, defaults.about.titleLines),
      lead: text(source.about?.lead, MAX_TEXT, defaults.about.lead),
      body: text(source.about?.body, MAX_TEXT, defaults.about.body),
      stats: normalizeStats(source.about?.stats, defaults.about.stats)
    },
    work: {
      index: text(source.work?.index, MAX_SHORT_TEXT, defaults.work.index),
      title: text(source.work?.title, MAX_SHORT_TEXT, defaults.work.title)
    },
    portfolioSection: {
      index: text(source.portfolioSection?.index, MAX_SHORT_TEXT, defaults.portfolioSection.index),
      titleLines: normalizeLines(source.portfolioSection?.titleLines, defaults.portfolioSection.titleLines),
      lead: text(source.portfolioSection?.lead, MAX_TEXT, defaults.portfolioSection.lead)
    },
    contact: {
      index: text(source.contact?.index, MAX_SHORT_TEXT, defaults.contact.index),
      pre: text(source.contact?.pre, MAX_SHORT_TEXT, defaults.contact.pre),
      titleLines: normalizeLines(source.contact?.titleLines, defaults.contact.titleLines)
    },
    footer: {
      builtWith: text(source.footer?.builtWith, MAX_SHORT_TEXT, defaults.footer.builtWith),
      timeZone: text(source.footer?.timeZone, 80, defaults.footer.timeZone)
    }
  };
}

function normalizeGallery(value, fallback = []) {
  const items = list(value, 30).map(item => {
    const type = item?.type === 'video' ? 'video' : 'image';
    return {
      type,
      src: safeUrl(item?.src),
      alt: text(item?.alt, MAX_SHORT_TEXT),
      caption: text(item?.caption, MAX_TEXT)
    };
  }).filter(item => item.src && item.caption);
  return items.length ? items : clone(fallback);
}

function normalizeProject(value, index, existingId = '') {
  const item = value && typeof value === 'object' ? value : {};
  return {
    id: text(item.id, 80, existingId || `${slug(item.title || 'project')}-${index + 1}`),
    idx: text(item.idx, 20, String(index + 1).padStart(2, '0')),
    title: text(item.title, MAX_SHORT_TEXT, 'Untitled project'),
    cat: text(item.cat, MAX_SHORT_TEXT, 'Creative development'),
    year: text(item.year, 12, String(new Date().getFullYear())),
    gradient: safeGradient(item.gradient),
    desc: text(item.desc, MAX_TEXT)
  };
}

function normalizePortfolioItem(value, index, existingId = '', fallbackGallery = []) {
  const item = value && typeof value === 'object' ? value : {};
  return {
    id: text(item.id, 80, existingId || `${slug(item.title || 'portfolio')}-${index + 1}`),
    idx: text(item.idx, 20, String(index + 1).padStart(2, '0')),
    title: text(item.title, MAX_SHORT_TEXT, 'Untitled experiment'),
    role: text(item.role, MAX_SHORT_TEXT, 'Personal project'),
    stack: list(item.stack, 20).map(value => text(value, 60)).filter(Boolean),
    year: text(item.year, 12, String(new Date().getFullYear())),
    gradient: safeGradient(item.gradient),
    desc: text(item.desc, MAX_TEXT),
    live: safeUrl(item.live),
    source: safeUrl(item.source),
    images: list(item.images, 20).map(value => safeUrl(value)).filter(Boolean),
    overview: text(item.overview, MAX_TEXT),
    highlights: list(item.highlights, 20).map(value => text(value, MAX_SHORT_TEXT)).filter(Boolean),
    gallery: normalizeGallery(item.gallery, fallbackGallery)
  };
}

function uniqueIds(items) {
  const used = new Set();
  return items.map((item, index) => {
    let id = item.id || `item-${index + 1}`;
    while (used.has(id)) id = `${id}-${index + 1}`;
    used.add(id);
    return { ...item, id };
  });
}

export function normalizeContent(value = {}) {
  const source = value?.content && typeof value.content === 'object' ? value.content : value;
  const site = source?.siteConfig && typeof source.siteConfig === 'object' ? source.siteConfig : {};
  const nextProjects = list(source?.projects).map((item, index) => normalizeProject(item, index));
  const nextPortfolio = list(source?.portfolio).map((item, index) => normalizePortfolioItem(item, index, '', gallerySeed[index] || []));
  return {
    siteConfig: {
      brand: text(site.brand, 80, siteConfig.brand),
      name: text(site.name, MAX_SHORT_TEXT, siteConfig.name),
      role: text(site.role, MAX_SHORT_TEXT, siteConfig.role),
      location: text(site.location, MAX_SHORT_TEXT, siteConfig.location),
      email: text(site.email, 180, siteConfig.email),
      year: Number.isFinite(Number(site.year)) ? Number(site.year) : siteConfig.year
    },
    pageContent: normalizePageContent(source?.pageContent),
    navLinks: uniqueIds(list(source?.navLinks).map((item, index) => ({
      id: text(item?.id, 80, `nav-${index + 1}`),
      label: text(item?.label, MAX_SHORT_TEXT, 'Link'),
      href: safeUrl(item?.href, '#home'),
      index: text(item?.index, 12, String(index + 1).padStart(2, '0'))
    }))),
    socials: uniqueIds(list(source?.socials).map((item, index) => ({
      id: text(item?.id, 80, `social-${index + 1}`),
      label: text(item?.label, MAX_SHORT_TEXT, 'Social'),
      href: safeUrl(item?.href)
    }))),
    projects: uniqueIds(nextProjects),
    portfolio: uniqueIds(nextPortfolio)
  };
}

const defaultContent = normalizeContent({ siteConfig, pageContent, navLinks, socials, projects, portfolio });
let content = clone(defaultContent);
let meta = { revision: 0, updatedAt: null };
let writeQueue = Promise.resolve();

function writeSnapshot() {
  const snapshot = JSON.stringify({ version: 1, ...meta, content }, null, 2);
  writeQueue = writeQueue.catch(() => {}).then(() => fs.writeFile(CONTENT_FILE, snapshot, 'utf8'));
  return writeQueue;
}

export async function initContentStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(CONTENT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    content = normalizeContent(parsed.content || parsed);
    meta = {
      revision: Number.isFinite(Number(parsed.revision)) ? Number(parsed.revision) : 1,
      updatedAt: parsed.updatedAt || new Date().toISOString()
    };
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('[content] seed restored:', error.message);
    content = clone(defaultContent);
    meta = { revision: 1, updatedAt: new Date().toISOString() };
    await writeSnapshot();
  }
}

export function getContent() {
  return clone(content);
}

export function getContentMeta() {
  return { ...meta };
}

export async function saveContent(value) {
  content = normalizeContent(value);
  meta = { revision: meta.revision + 1, updatedAt: new Date().toISOString() };
  await writeSnapshot();
  return { content: getContent(), meta: getContentMeta() };
}

export async function mutateCollection(collection, action, id, value) {
  if (!COLLECTIONS.has(collection)) throw new Error('Unsupported content collection');
  const items = [...content[collection]];
  if (action === 'create') {
    const normalized = collection === 'projects'
      ? normalizeProject(value, items.length)
      : collection === 'portfolio'
        ? normalizePortfolioItem(value, items.length)
        : { ...value, id: text(value?.id, 80, `${collection}-${items.length + 1}`) };
    items.push(normalized);
  } else {
    const index = items.findIndex(item => item.id === id);
    if (index < 0) throw new Error('Content item not found');
    if (action === 'delete') items.splice(index, 1);
    if (action === 'update') {
      const merged = { ...items[index], ...(value || {}), id: items[index].id };
      items[index] = collection === 'projects'
        ? normalizeProject(merged, index, items[index].id)
        : collection === 'portfolio'
          ? normalizePortfolioItem(merged, index, items[index].id)
          : merged;
    }
  }
  return saveContent({ ...content, [collection]: items });
}

export function getContentFilePath() {
  return CONTENT_FILE;
}
