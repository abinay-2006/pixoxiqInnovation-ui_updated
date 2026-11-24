import { useState } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useAuthGate } from '@/context/AuthContext';
import { photo, img, onImgError } from '@/lib/media';
import { EASE } from '@/components/ui/section';

const credentials = ['ISO 9001:2015', 'TÜV Certified', 'Make in India'];

const stats = [
  { value: '50+', label: 'Global Clients' },
  { value: '500+', label: 'Products Delivered' },
  { value: '50+', label: 'Countries Exported' },
  { value: '24/7', label: 'Support Available' },
];

const heroImage = photo('pcbDark');
const heroFallback = img('OEM2').src;

// The signal path: a circuit trace with 45° bends connecting the two states
// of the brand statement — outline (idea) to solid (reality).
const TRACE = 'M 8 16 H 330 L 402 64 H 798 L 870 16 H 1192';

const SignalTrace = ({ reduce }: { reduce: boolean }) => (
  <span className="block h-9 w-full md:h-14" aria-hidden="true">
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="h-full w-full overflow-visible">
      <motion.path
        d={TRACE}
        fill="none"
        stroke="hsl(81 77% 41% / 0.85)"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.55 }}
      />
      {/* pads + vias */}
      <rect x="0" y="8" width="16" height="16" fill="none" stroke="hsl(81 77% 41%)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <rect x="1184" y="8" width="16" height="16" fill="hsl(81 77% 41%)" />
      <circle cx="402" cy="64" r="4" fill="hsl(132 11% 9%)" stroke="hsl(84 53% 60%)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <circle cx="798" cy="64" r="4" fill="hsl(132 11% 9%)" stroke="hsl(84 53% 60%)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      {!reduce && (
        <circle r="3.5" fill="hsl(84 53% 60%)">
          <animateMotion dur="7s" repeatCount="indefinite" path={TRACE} />
        </circle>
      )}
    </svg>
  </span>
);

/** Line-mask entrance for display type. */
const Line = ({ children, delay, reduce }: { children: React.ReactNode; delay: number; reduce: boolean }) => (
  <span className="block overflow-hidden py-[0.06em] -my-[0.06em]">
    <motion.span
      className="block"
      initial={reduce ? false : { y: '112%' }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const gate = useAuthGate();
  const reduce = useReducedMotion();
  const [finePointer] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);

  // Lightweight pointer atmosphere — desktop only, spring-smoothed, no re-renders.
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const gx = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.6 });
  const gy = useSpring(my, { stiffness: 50, damping: 18, mass: 0.6 });

  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.85, ease: EASE, delay } };

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-0 pt-32 md:pt-40 lg:pt-44"
      onMouseMove={(e) => {
        if (reduce || !finePointer) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
    >
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      {finePointer && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 -ml-[280px] -mt-[280px] hidden h-[560px] w-[560px] rounded-full md:block"
          style={{ x: gx, y: gy, background: 'radial-gradient(circle, hsl(81 77% 41% / 0.08), transparent 65%)' }}
        />
      )}

      <div className="container-site relative">
        {/* Editorial meta rail */}
        <motion.div {...enter(0)} className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 pb-5">
          <span className="kicker">OEM &amp; ODM Electronics Partner · Kerala, India</span>
          <span className="hidden items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-subtle sm:flex">
            Concept <ArrowDownRight size={13} className="text-primary" /> Production
          </span>
        </motion.div>

        {/* The monument — outline becomes reality, traced by a live signal */}
        <div className="pt-12 md:pt-16">
          <h1 className="heading-monument text-foreground">
            <Line delay={0.08} reduce={!!reduce}>
              <span className="text-outline whitespace-nowrap">Beyond Ideas.</span>
            </Line>
            <SignalTrace reduce={!!reduce} />
            <Line delay={0.32} reduce={!!reduce}>
              <span className="whitespace-nowrap">
                Into{' '}
                <span className="text-photo" style={{ backgroundImage: `url(${heroImage.src})` }}>
                  Reality.
                </span>
              </span>
            </Line>
          </h1>

          <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <motion.p {...enter(0.42)} className="lead max-w-xl text-pretty">
              We bring technology, engineering and creative thinking together to develop solutions that move ideas
              forward — taking consumer electronics and IoT products from concept and R&amp;D to quality-assured,
              market-ready production.
            </motion.p>
            <motion.div {...enter(0.48)} className="flex flex-wrap items-center gap-3">
              <a href="#contact" onClick={(e) => gate(e, '/#contact')} className="btn-primary group">
                Start Your Project
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#services" className="btn-secondary">
                Explore Our Services
              </a>
            </motion.div>
          </div>

          <motion.ul {...enter(0.54)} className="mt-10 flex flex-wrap gap-x-8 gap-y-2" aria-label="Credentials">
            {credentials.map((label) => (
              <li key={label} className="flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-subtle">
                <span className="h-1 w-1 rotate-45 bg-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Cinematic band */}
        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, scale: 1.03 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1.1, ease: EASE, delay: 0.3 } })}
          className="media-frame mt-14 aspect-[16/10] w-full md:mt-16 md:aspect-[21/9] lg:aspect-[2.35/1]"
        >
          <img
            {...heroImage}
            sizes="100vw"
            alt="Macro view of an assembled electronics circuit board"
            data-fallback-src={heroFallback}
            {...{ fetchpriority: 'high' }}
            decoding="async"
            onError={onImgError}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between md:p-10">
            <div>
              <span className="kicker">In-house R&amp;D</span>
              <p className="mt-2 max-w-md font-editorial text-2xl leading-tight text-foreground md:text-3xl">
                Hardware, firmware &amp; software under one roof
              </p>
            </div>
            <span className="hidden shrink-0 text-[11px] uppercase tracking-[0.28em] text-soft-green md:block">01 — 05 / Capabilities</span>
          </div>
        </motion.div>

        {/* Stats as an editorial rule, not a card grid */}
        <motion.dl {...enter(0.6)} className="mt-10 grid grid-cols-2 border-t border-border md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`border-b border-border py-7 md:border-b-0 ${i < 3 ? 'md:border-r' : ''} ${i % 2 === 0 ? 'border-r border-border md:border-r' : ''} px-2 md:px-7 md:first:pl-0`}>
              <dt className="text-[11px] uppercase tracking-[0.18em] text-subtle">{s.label}</dt>
              <dd className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {s.value}
                <span className="ml-0.5 text-primary">.</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
