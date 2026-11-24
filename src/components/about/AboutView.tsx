import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { getIcon } from '@/lib/icons';
import { safeHref, isExternal, type AboutContent, type AboutImage, type AboutLink, type AboutPanel } from '@/lib/about';
import { cn } from '@/lib/utils';
import { onImgError, optimized, photo, safeImageUrl } from '@/lib/media';
import { StageMark } from '@/components/ui/section';

const CAP_PHOTOS = ['pcbTraces', 'packaging', 'printer3d', 'codeAlt'] as const;

// Renders the About Us section from content (published data, fallback, or an admin preview).

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: i * 0.08 } }),
};

const Reveal = ({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) => {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={fadeUp} custom={index} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
      {children}
    </motion.div>
  );
};

const Eyebrow = ({ children }: { children: ReactNode }) =>
  children ? <span className="eyebrow">{children}</span> : null;

const SectionHeading = ({
  eyebrow,
  heading,
  highlight,
  description,
  align = 'left',
}: {
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}) => (
  <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
    <Eyebrow>{eyebrow}</Eyebrow>
    {(heading || highlight) && (
      <h2 className="heading-editorial mt-6">
        {heading} {highlight && <span className="block italic text-soft-green">{highlight}</span>}
      </h2>
    )}
    {description && <p className="lead mt-6 max-w-2xl">{description}</p>}
  </Reveal>
);

const CtaLink = ({ link, variant = 'primary' }: { link: AboutLink; variant?: 'primary' | 'ghost' }) => {
  const href = safeHref(link.url);
  if (!link.label || !href) return null;
  const external = isExternal(href);
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn('btn group', variant === 'primary' ? 'btn-primary' : 'btn-secondary')}
    >
      {link.label}
      {external ? (
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </a>
  );
};

// Image with a branded placeholder when none is set
const Media = ({ src, alt, className, icon, priority, position = 'center', fallback }: { src?: string | AboutImage; alt: string; className?: string; icon?: string; priority?: boolean; position?: string; fallback?: string }) => {
  const [failed, setFailed] = useState(false);
  const raw = typeof src === 'string' ? { src, mobileSrc: '', position } : { src: '', mobileSrc: '', position: 'center', ...(src || {}) };
  const resolved = raw.src ? optimized(raw.src) : fallback ? optimized(fallback) : null;
  const mobileSrc = safeImageUrl(raw.mobileSrc);
  const objectPosition = raw.position || position || 'center';
  return (
    <div className={cn('relative overflow-hidden bg-card', className)}>
      {resolved?.src && !failed ? (
        <picture>
          {mobileSrc && <source media="(max-width: 639px)" srcSet={mobileSrc} onError={() => setFailed(true)} />}
          <img
            {...resolved}
            src={safeImageUrl(resolved.src) ?? '/placeholder.svg'}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={(e) => {
              setFailed(true);
              onImgError(e);
            }}
            style={{ objectPosition }}
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </picture>
      ) : (
        <div className="absolute inset-0 grid-bg opacity-50" />
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
    </div>
  );
};

// ---------- A. Hero ----------
const Hero = ({ data }: { data: AboutContent['hero'] }) => (
  <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
    <div className="lg:col-span-7">
      <Reveal>
        <Eyebrow>{data.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal index={1}>
        <h2 className="heading-xl mt-6 text-balance">
          {data.headline} {data.highlight && <span className="block font-editorial italic text-soft-green">{data.highlight}</span>}
        </h2>
      </Reveal>
      {data.intro && (
        <Reveal index={2}>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">{data.intro}</p>
        </Reveal>
      )}
      <Reveal index={3} className="mt-10 flex flex-wrap gap-4">
        <CtaLink link={data.primaryCta} />
        <CtaLink link={data.secondaryCta} variant="ghost" />
      </Reveal>
    </div>
    <Reveal index={2} className="lg:col-span-5">
      <div className="relative">
        <Media src={data.image} fallback={photo('pcbBlue').src} alt={data.headline || 'About PIXOXIQ'} priority className="group relative aspect-[16/9] sm:aspect-[4/3] lg:aspect-[4/5] border border-border" />
      </div>
    </Reveal>
  </div>
);

// ---------- B. Company introduction ----------
const Intro = ({ data }: { data: AboutContent['intro'] }) => {
  const rows = [
    { n: '01', title: 'Manufacturing & R&D', text: data.manufacturing },
    { n: '02', title: 'OEM / ODM', text: data.oem },
    { n: '03', title: 'Make in India · Make in Kerala', text: data.makeInIndia },
  ].filter((r) => r.text);

  return (
    <div>
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-8">
          <SectionHeading eyebrow={data.eyebrow} heading={data.heading} highlight={data.highlight} description={data.description} />
          <Reveal index={1}>
          <Media src={data.image} fallback={photo('serverRacks').src} alt={data.heading || 'Company'} icon="Factory" className="group aspect-[16/9] lg:aspect-[4/5] rounded-none border border-border" />
          </Reveal>
        </div>
        <div className="lg:col-span-7 lg:pt-16">
          {rows.map((row, i) => (
            <Reveal key={row.n} index={i} className="group grid grid-cols-[auto_1fr] gap-6 md:gap-10 py-8 border-t border-border last:border-b">
              <span className="font-display text-sm text-primary/80 pt-1.5 tabular-nums">{row.n}</span>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-semibold transition-colors group-hover:text-primary">{row.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed md:text-lg">{row.text}</p>
              </div>
            </Reveal>
          ))}
          {data.highlights.length > 0 && (
            <Reveal className="mt-8 flex flex-wrap gap-2">
              {data.highlights.map((h, i) => (
                <span key={`${h}-${i}`} className="px-4 py-2 rounded-full border border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors">
                  {h}
                </span>
              ))}
            </Reveal>
          )}
        </div>
      </div>
      {data.stats.length > 0 && (
        <Reveal className="mt-16 md:mt-20 grid grid-cols-2 lg:grid-cols-4 rounded-none border border-border bg-gradient-to-b from-card to-background overflow-hidden">
          {data.stats.map((s, i) => (
            <div
              key={s.id}
              className={cn('p-6 md:p-8 border-border', i % 2 === 1 && 'border-l', i >= 2 && 'border-t lg:border-t-0', i % 4 !== 0 && 'lg:border-l')}
            >
              <p className="font-display text-2xl md:text-3xl font-bold tracking-tight">{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </Reveal>
      )}
    </div>
  );
};

// ---------- C. Capabilities ----------
const Capabilities = ({ data }: { data: AboutContent['capabilities'] }) => {
  const [active, setActive] = useState(0);
  const items = data.items;
  const current = items[Math.min(active, items.length - 1)];
  if (!items.length) return null;

  return (
    <div>
      <SectionHeading eyebrow={data.eyebrow} heading={data.heading} highlight={data.highlight} description={data.description} />
      <div className="mt-14 grid xl:grid-cols-12 gap-10 xl:gap-14 items-start">
        <div className="xl:col-span-6">
          {items.map((item, i) => {
            const Icon = getIcon(item.icon, getIcon('Cpu'));
            const on = i === active;
            return (
              <Reveal key={item.id} index={i}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={cn(
                    'relative w-full text-left py-6 md:py-7 border-t border-border flex gap-5 items-start transition-colors',
                    i === items.length - 1 && 'border-b'
                  )}
                >
                  <span
                    className={cn(
                      'absolute left-0 top-[-1px] h-px bg-primary transition-all duration-500',
                      on ? 'w-full' : 'w-0'
                    )}
                  />
                  <span
                    className={cn(
                      'h-11 w-11 shrink-0 rounded-none border flex items-center justify-center transition-all duration-300',
                      on ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-primary'
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className={cn('block font-display text-xl md:text-2xl font-semibold transition-colors', on ? 'text-foreground' : 'text-foreground/70')}>
                      {item.title}
                    </span>
                    <span
                      className={cn(
                        'block text-muted-foreground leading-relaxed overflow-hidden transition-all duration-500',
                        on ? 'max-h-40 mt-2 opacity-100' : 'max-h-40 mt-2 opacity-100 xl:max-h-0 xl:mt-0 xl:opacity-0'
                      )}
                    >
                      {item.description}
                    </span>
                  </span>
                  <span className="hidden md:block font-display text-sm text-muted-foreground tabular-nums pt-1">{String(i + 1).padStart(2, '0')}</span>
                </button>
                {/* Mobile: image under each capability */}
                {(
                  <Media src={item.image} fallback={photo(CAP_PHOTOS[i % CAP_PHOTOS.length]).src} alt={item.title} icon={item.icon} className="xl:hidden aspect-[4/3] rounded-none border border-border mb-6" />
                )}
              </Reveal>
            );
          })}
        </div>
        <div className="hidden xl:block xl:col-span-6 xl:sticky xl:top-28">
          <div className="relative aspect-[4/3] rounded-none border border-border overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Media src={current.image} fallback={photo(CAP_PHOTOS[active % CAP_PHOTOS.length]).src} alt={current.title} icon={current.icon} className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-dark-green/90 via-dark-green/50 to-transparent text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-white/80">{String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">{current.title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- D. Vision & Mission ----------
const PurposePanel = ({ panel, icon, index }: { panel: AboutPanel; icon: string; index: number }) => {
  const Icon = getIcon(icon);
  return (
    <Reveal index={index} className="group relative flex flex-col rounded-none border border-border bg-gradient-to-b from-card to-background overflow-hidden transition-colors duration-500 hover:border-primary/40">
      {panel.image && <Media src={panel.image} alt={panel.heading} icon={icon} className="aspect-[16/8] border-b border-border" />}
      <div className="relative flex-1 p-8 md:p-10">
        <div className="absolute right-6 top-6 opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.12]">
          <Quote className="h-28 w-28 text-primary" />
        </div>
        <div className="flex items-center gap-3">
          <span className="h-10 w-10 rounded-none bg-primary/10 flex items-center justify-center">
            <Icon className="h-5 w-5 text-primary" />
          </span>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">{panel.heading}</h3>
        </div>
        {panel.quote && (
          <blockquote className="mt-8 font-editorial text-3xl leading-tight text-foreground md:text-4xl">“{panel.quote}”</blockquote>
        )}
        {panel.description && <p className="mt-6 text-muted-foreground leading-relaxed">{panel.description}</p>}
      </div>
    </Reveal>
  );
};

const VisionMission = ({ data }: { data: AboutContent['visionMission'] }) => (
  <div>
    <SectionHeading eyebrow={data.eyebrow} heading={data.heading} highlight={data.highlight} align="center" />
    <div className="mt-14 grid md:grid-cols-2 gap-6">
      <PurposePanel panel={data.vision} icon="Monitor" index={0} />
      <PurposePanel panel={data.mission} icon="Rocket" index={1} />
    </div>
  </div>
);

// ---------- E. Pillars ----------
const Pillars = ({ data }: { data: AboutContent['pillars'] }) => {
  const reduce = useReducedMotion();
  if (!data.items.length) return null;
  const n = data.items.length;
  const lgCols = n % 3 === 0 && n % 4 !== 0 ? 3 : 4;
  const cols = lgCols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';
  // Empty cells that complete the last row, so the grid's hairline background never shows as a block
  const lgFill = (lgCols - (n % lgCols)) % lgCols;
  const smFill = n % 2;
  const fillers = Array.from({ length: Math.max(lgFill, smFill) }, (_, i) =>
    cn('hidden bg-background', i < smFill && 'sm:block', i < lgFill ? 'lg:block' : 'lg:hidden')
  );
  return (
    <div>
      <SectionHeading eyebrow={data.eyebrow} heading={data.heading} highlight={data.highlight} description={data.description} align="center" />
      <div className={cn('mt-14 grid sm:grid-cols-2 gap-px rounded-none overflow-hidden border border-border bg-border', cols)}>
        {data.items.map((p, i) => {
          const Icon = getIcon(p.icon, getIcon('Star'));
          return (
            <Reveal key={p.id} index={i} className="bg-background">
              <motion.div
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative h-full p-8 md:p-9 overflow-hidden"
              >
                <span className="absolute left-0 top-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-border transition-colors duration-500 group-hover:border-primary group-hover:bg-primary">
                      <Icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground" />
                    </span>
                    <span className="font-display text-5xl font-bold text-foreground/[0.06] transition-colors duration-500 group-hover:text-primary/20 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-bold uppercase tracking-wide">{p.title}</h3>
                  {p.subtitle && <p className="mt-1 text-sm text-primary">{p.subtitle}</p>}
                  {p.description && <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.description}</p>}
                </div>
              </motion.div>
            </Reveal>
          );
        })}
        {fillers.map((c, i) => (
          <div key={`fill-${i}`} className={c} aria-hidden="true" />
        ))}
      </div>
    </div>
  );
};

// ---------- F. Manufacturing journey ----------
const Journey = ({ data }: { data: AboutContent['journey'] }) => {
  const reduce = useReducedMotion();
  const n = data.items.length;
  if (!n) return null;
  return (
    <div>
      <SectionHeading eyebrow={data.eyebrow} heading={data.heading} highlight={data.highlight} description={data.description} />

      {/* Desktop: horizontal */}
      <div className="hidden lg:block mt-16 relative">
        <div className="absolute left-0 right-0 top-6 h-px bg-border" />
        <motion.div
          className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-primary via-primary to-primary/0 origin-left"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {data.items.map((s, i) => {
            const Icon = getIcon(s.icon, getIcon('Rocket'));
            return (
              <Reveal key={s.id} index={i + 1} className="group relative">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-background transition-colors duration-300 group-hover:bg-primary">
                  <Icon className="h-5 w-5 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Step {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{s.title}</h3>
                {s.description && <p className="mt-3 text-sm text-muted-foreground leading-relaxed pr-4">{s.description}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Mobile & tablet: vertical */}
      <div className="lg:hidden mt-12 relative pl-16">
        <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-border" />
        <div className="space-y-10">
          {data.items.map((s, i) => {
            const Icon = getIcon(s.icon, getIcon('Rocket'));
            return (
              <Reveal key={s.id} index={i} className="relative">
                <div className="absolute -left-16 top-0 h-12 w-12 rounded-full border border-primary/50 bg-background flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground pt-1">Step {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{s.title}</h3>
                {s.description && <p className="mt-2 text-muted-foreground leading-relaxed">{s.description}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ---------- G. Final CTA ----------
const FinalCta = ({ data }: { data: AboutContent['cta'] }) => (
  <Reveal className="relative overflow-hidden border-y border-border bg-surface px-6 py-16 md:px-16 md:py-24">
    <div className="rule-green absolute left-0 right-0 top-0" />
    <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <span className="kicker">Next station</span>
        {data.heading && <h2 className="heading-editorial mt-4 text-balance">{data.heading}</h2>}
      </div>
      <div className="lg:col-span-5">
        {data.description && <p className="text-lg text-muted-foreground leading-relaxed">{data.description}</p>}
        <div className="mt-8">
          <CtaLink link={{ label: data.buttonLabel, url: data.buttonUrl }} />
        </div>
      </div>
    </div>
  </Reveal>
);

// ---------- section ----------
const Block = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('container-site', className)}>{children}</div>
);

const AboutView = ({ content: c }: { content: AboutContent }) => {
  const show = c.sections;
  return (
    <section id="about" className="relative overflow-hidden section" aria-label="About PIXOXIQ">
      <div className="relative z-10 space-y-24 md:space-y-32">
        <Block>
          <StageMark stage="02" label="The Company" className="mb-0 md:mb-0" />
        </Block>
        {show.hero && (
          <Block>
            <Hero data={c.hero} />
          </Block>
        )}
        {show.intro && (
          <Block>
            <Intro data={c.intro} />
          </Block>
        )}
        {show.capabilities && (
          <Block>
            <Capabilities data={c.capabilities} />
          </Block>
        )}
        {show.visionMission && (
          <Block>
            <VisionMission data={c.visionMission} />
          </Block>
        )}
        {show.pillars && (
          <Block>
            <Pillars data={c.pillars} />
          </Block>
        )}
        {show.journey && (
          <Block>
            <Journey data={c.journey} />
          </Block>
        )}
        {show.cta && (
          <Block>
            <FinalCta data={c.cta} />
          </Block>
        )}
      </div>
    </section>
  );
};

export default AboutView;
