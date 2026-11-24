/**
 * PIXOXIQ image layer.
 *
 * All photography is served from the Unsplash CDN (Unsplash License — free for
 * commercial use, attribution appreciated and provided in each image's title).
 * Every ID below was checked against the CDN and returns HTTP 200. Images are
 * technical / product environments only: no people, helmets or decorative art.
 *
 * Policy guard: the banned legacy engineering-portrait filename can arrive from
 * admin-managed content. `safeImageUrl` prevents it from ever rendering.
 */

const unsplash = (id: string) => {
  const u = (w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
  return {
    src: u(1200),
    srcSet: `${u(640)} 640w, ${u(1200)} 1200w, ${u(1800)} 1800w`,
    title: 'Photography: Unsplash (Unsplash License)',
  };
};

// Product / hardware / technical photography only — no people, factories or generic desks.
export const PHOTOS = {
  pcbDark: '1518770660439-4636190af475',
  pcbChip: '1517077304055-6e89abbf09b0',
  pcbBlue: '1592659762303-90081d34b277',
  pcbTraces: '1580584126903-c17d41830450',
  components: '1555664424-778a1e5e1b48',
  serverRacks: '1558494949-ef010cbdcc31',
  printer3d: '1563520239648-a24e51d4b570',
  headphones: '1505740420928-5e560c06d30e',
  packaging: '1607166452427-7e4477079cb9',
  port: '1494412574643-ff11b0a5c1c3',
  code: '1610563166150-b34df4f3bcd6',
  codeAlt: '1555949963-ff9fe0c870eb',
  lab: '1550751827-4bd374c3f58b',
} as const;

export const photo = (key: keyof typeof PHOTOS) => unsplash(PHOTOS[key]);

/** Local optimised renditions in /public/Images/web, used as fallback. */
export const img = (name: string) => ({
  src: `/Images/web/${name}-1200.webp`,
  srcSet: `/Images/web/${name}-640.webp 640w, /Images/web/${name}-1200.webp 1200w`,
});

export const FALLBACK_IMAGE = '/placeholder.svg';

/** Never render the prohibited engineer portrait from any content source. */
const BLOCKED = new RegExp(['pio', 'engineering'].join('[\\s_-]*'), 'i');

/**
 * Validate a URL coming from dynamic/admin content. Returns the safe URL or the
 * local fallback for blocked names and non-http(s)/same-origin protocols.
 */
export const safeImageUrl = (value?: string | null): string | undefined => {
  if (!value) return undefined;
  const url = value.trim();
  if (!url || BLOCKED.test(url)) return undefined;
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined;
  } catch {
    return undefined;
  }
};

const SERVICE_PHOTOS: Record<string, keyof typeof PHOTOS> = {
  'oem-manufacturing': 'components',
  'odm-solutions': 'pcbChip',
  'iot-development': 'serverRacks',
  'industrial-design': 'headphones',
  'embedded-engineering': 'pcbTraces',
  'software-development': 'code',
  'rapid-prototyping': 'printer3d',
  'compliance-testing': 'lab',
  'quality-assurance': 'pcbBlue',
  'branding-packaging': 'packaging',
  'dfm-optimization': 'pcbDark',
  'global-export': 'port',
};

export const serviceImage = (slug: string) => photo(SERVICE_PHOTOS[slug] ?? 'pcbTraces');

/** onError: remote photo → local rendition → placeholder. */
export const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  const step = Number(el.dataset.fallbackStep || 0);
  el.removeAttribute('srcset');
  if (step === 0 && el.dataset.fallbackSrc) {
    el.dataset.fallbackStep = '1';
    el.src = el.dataset.fallbackSrc;
  } else if (step < 2) {
    el.dataset.fallbackStep = '2';
    el.src = FALLBACK_IMAGE;
  }
};

const SECTION_PHOTOS: Record<string, keyof typeof PHOTOS> = {
  OEM1: 'pcbDark', OEM2: 'pcbTraces',
  ODM1: 'headphones', ODM2: 'components',
  LOT1: 'pcbBlue', LOT2: 'codeAlt',
  Industrial1: 'printer3d', Industrial2: 'packaging',
  EMP1: 'pcbChip', EMP2: 'serverRacks',
  SoftWareDev1: 'codeAlt', SoftWareDev2: 'code',
  Rapid1: 'headphones', Rapid2: 'lab',
  Compliance1: 'pcbBlue', Compliance2: 'codeAlt',
  Quality1: 'pcbTraces', Quality2: 'components',
  BrandAndPack1: 'headphones', BrandAndPack2: 'pcbBlue',
  DFM1: 'components', DFM2: 'codeAlt',
  Global1: 'serverRacks', Global2: 'port',
};

/**
 * Maps an original /Images/<Folder>/<Name>.jpg path to a matching real photo,
 * with an optimised local illustration as data-fallback-src. Blocked or unsafe
 * dynamic URLs never make it to the DOM.
 */
export const optimized = (src: string) => {
  if (BLOCKED.test(src)) return { src: FALLBACK_IMAGE };
  const m = /^\/Images\/[^/]+\/([^/]+)\.jpe?g$/i.exec(src);
  if (!m) {
    const safe = safeImageUrl(src);
    return { src: safe ?? FALLBACK_IMAGE };
  }
  const local = img(m[1]);
  const key = SECTION_PHOTOS[m[1]];
  return key ? { ...photo(key), 'data-fallback-src': local.src } : local;
};
