// About Us content, managed from the admin panel (About Us page) and served by
// GET /api/public/about. FALLBACK_ABOUT mirrors the backend defaults
// (backend src/utils/aboutContent.js) and is used if the API is unreachable.

export type AboutSectionKey = 'hero' | 'intro' | 'capabilities' | 'visionMission' | 'pillars' | 'journey' | 'cta';

export interface AboutLink {
  label: string;
  url: string;
}

interface SectionHeader {
  eyebrow: string;
  heading: string;
  highlight: string;
}

export interface AboutPanel {
  heading: string;
  quote: string;
  description: string;
  image: AboutImage | string;
}

export interface AboutImage {
  src: string;
  mobileSrc?: string;
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
}

export interface AboutContent {
  sections: Record<AboutSectionKey, boolean>;
  hero: { eyebrow: string; headline: string; highlight: string; intro: string; image: AboutImage | string; primaryCta: AboutLink; secondaryCta: AboutLink };
  intro: SectionHeader & {
    description: string;
    manufacturing: string;
    oem: string;
    makeInIndia: string;
    image: AboutImage | string;
    stats: { id: string; value: string; label: string }[];
    highlights: string[];
  };
  capabilities: SectionHeader & {
    description: string;
    items: { id: string; title: string; description: string; icon: string; image: AboutImage | string }[];
  };
  visionMission: SectionHeader & { vision: AboutPanel; mission: AboutPanel };
  pillars: SectionHeader & { description: string; items: { id: string; title: string; subtitle: string; description: string; icon: string }[] };
  journey: SectionHeader & { description: string; items: { id: string; title: string; description: string; icon: string }[] };
  cta: { heading: string; description: string; buttonLabel: string; buttonUrl: string };
  publishedAt?: string | null;
}

// Only allow safe link targets (content can also arrive from the admin preview window)
export const safeHref = (url?: string): string | null => {
  const u = (url || '').trim();
  if (!u) return null;
  if (/^(#|\/(?!\/))/.test(u) || /^(https?:\/\/|mailto:|tel:)/i.test(u)) return u;
  return null;
};

export const isExternal = (url: string) => /^https?:\/\//i.test(url);

export const FALLBACK_ABOUT: AboutContent = {
  sections: { hero: true, intro: true, capabilities: true, visionMission: true, pillars: true, journey: true, cta: true },
  hero: {
    eyebrow: 'Who We Are',
    headline: 'Pioneering',
    highlight: 'Electronics Innovation',
    intro:
      'Pixoxiq Innovations Pvt. Ltd. is a premier consumer electronics manufacturer and end-to-end solution provider. We bridge the gap between concept and consumer, specialising in the R&D, design and mass production of smart gadgets, audio devices and IoT products.',
    image: '',
    primaryCta: { label: 'Partner With Us', url: '#contact' },
    secondaryCta: { label: 'Explore Services', url: '#services' },
  },
  intro: {
    eyebrow: 'The Company',
    heading: 'From concept to',
    highlight: 'market-ready reality',
    description:
      'We empower brands and businesses with complete product development, from the first idea to products on shelves around the world.',
    manufacturing:
      'With full-fledged manufacturing units and a dedicated R&D department, we take products from idea generation and validation through prototyping and design for manufacturing, backed by high-standard quality checks.',
    oem: 'Comprehensive OEM/ODM services let partners launch under their own brand, using our engineering, tooling and production capacity.',
    makeInIndia:
      'As proud contributors to the Make in India and Make in Kerala initiatives, we export world-class electronics from India to global markets, establishing India as a hub for quality electronics manufacturing.',
    image: '',
    stats: [
      { id: 'stat-rd', value: 'In-house', label: 'R&D & engineering' },
      { id: 'stat-mfg', value: 'End-to-end', label: 'Manufacturing' },
      { id: 'stat-oem', value: 'OEM / ODM', label: 'Partnership models' },
      { id: 'stat-made', value: 'Made in India', label: 'For global markets' },
    ],
    highlights: ['Smart gadgets', 'Audio devices', 'IoT products', 'Quality-checked production'],
  },
  capabilities: {
    eyebrow: 'Our Capabilities',
    heading: 'Everything it takes to',
    highlight: 'build great electronics',
    description: 'One partner across the full product lifecycle, so ideas move faster from the whiteboard to the factory floor.',
    items: [
      {
        id: 'cap-rd',
        title: 'Research & Development',
        description: 'Market research, feasibility studies and technology exploration that turn ideas into validated product concepts.',
        icon: 'Lightbulb',
        image: '',
      },
      {
        id: 'cap-design',
        title: 'Product Design & Engineering',
        description: 'Industrial design, electronics, firmware and mechanical engineering, all designed for manufacturing from day one.',
        icon: 'CircuitBoard',
        image: '',
      },
      {
        id: 'cap-proto',
        title: 'Prototyping & Validation',
        description: 'Rapid prototypes, reliability testing and certification support to de-risk every launch.',
        icon: 'TestTube',
        image: '',
      },
      {
        id: 'cap-oem',
        title: 'OEM/ODM Manufacturing',
        description: 'Scalable production with rigorous quality control, for your brand or ours, from pilot runs to mass production.',
        icon: 'Factory',
        image: '',
      },
    ],
  },
  visionMission: {
    eyebrow: 'Purpose',
    heading: 'What drives',
    highlight: 'us forward',
    vision: {
      heading: 'Our Vision',
      quote: 'Enhancing everyday life with smart and seamless technology.',
      description:
        'We aspire to be a global leader in the electronics sector, where our technology seamlessly integrates into daily routines, making life smarter, easier and more connected.',
      image: '',
    },
    mission: {
      heading: 'Our Mission',
      quote: 'Innovation that meets reliability at every step.',
      description: 'We are driven by a four-fold mission to deliver excellence in everything we create: innovate, simplify, sustain and expand.',
      image: '',
    },
  },
  pillars: {
    eyebrow: 'Our Principles',
    heading: 'Four Pillars of',
    highlight: 'Excellence',
    description: 'The principles that shape every product we design and every partnership we build.',
    items: [
      { id: 'pil-innovate', title: 'Innovate', subtitle: 'Push boundaries', description: 'Develop advanced, user-friendly electronics that push the boundaries of what is possible in consumer tech.', icon: 'Lightbulb' },
      { id: 'pil-simplify', title: 'Simplify', subtitle: 'Remove complexity', description: 'Make technology accessible and convenient, removing complexity to enhance the user experience.', icon: 'Layers' },
      { id: 'pil-sustain', title: 'Sustain', subtitle: 'Built to last', description: 'Focus on uncompromising quality, durability and efficiency in every product we manufacture.', icon: 'Shield' },
      { id: 'pil-expand', title: 'Expand', subtitle: 'Grow globally', description: 'Grow globally through robust OEM partnerships, retail expansion and international exports.', icon: 'Globe' },
    ],
  },
  journey: {
    eyebrow: 'Manufacturing Journey',
    heading: 'From idea to',
    highlight: 'delivery',
    description: 'A proven four-stage process that keeps quality, cost and timelines under control.',
    items: [
      { id: 'jr-ideate', title: 'Ideate', description: 'Define the product, its users and the market opportunity.', icon: 'Lightbulb' },
      { id: 'jr-engineer', title: 'Engineer', description: 'Design, prototype and validate electronics, firmware and enclosures.', icon: 'Cpu' },
      { id: 'jr-manufacture', title: 'Manufacture', description: 'Scale production with strict quality checks at every stage.', icon: 'Factory' },
      { id: 'jr-deliver', title: 'Deliver', description: 'Package, certify and ship to customers in India and worldwide.', icon: 'Truck' },
    ],
  },
  cta: {
    heading: 'Have a product idea? Let’s build it together.',
    description: 'Talk to our team about R&D, design or OEM/ODM manufacturing for your next electronics product.',
    buttonLabel: 'Start a Conversation',
    buttonUrl: '#contact',
  },
};
