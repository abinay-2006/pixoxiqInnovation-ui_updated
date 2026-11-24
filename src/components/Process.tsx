import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useAuthGate } from '@/context/AuthContext';
import { Reveal, SectionHeader, EASE } from '@/components/ui/section';
import { photo, onImgError } from '@/lib/media';
import { ArrowUpRight } from 'lucide-react';
import {
  Lightbulb,
  Search,
  PenTool,
  Cpu,
  TestTube,
  Box,
  Palette,
  Brush,
  Package,
  Video,
  Globe,
  Rocket,
} from 'lucide-react';

const processSteps = [
  {
    icon: Lightbulb,
    number: '01',
    title: 'Ideation & Concept',
    description: 'Understand customer needs, define core features, and validate feasibility with initial sketches and concept notes.',
    highlights: ['Customer needs analysis', 'Feature definition', 'Feasibility check'],
  },
  {
    icon: Search,
    number: '02',
    title: 'Market Research',
    description: 'Comprehensive competitor analysis, price benchmarking, and trend research to confirm market demand.',
    highlights: ['Competitor analysis', 'Target audience', 'Risk assessment'],
  },
  {
    icon: PenTool,
    number: '03',
    title: 'Industrial Design',
    description: 'Product shape development, ergonomics planning, aesthetic design, and material selection.',
    highlights: ['3D sketching', 'Ergonomics', 'Material selection'],
  },
  {
    icon: Cpu,
    number: '04',
    title: 'R&D Engineering',
    description: 'Hardware engineering, embedded systems, firmware development, and software integration.',
    highlights: ['PCB design', 'Firmware dev', 'App development'],
  },
  {
    icon: TestTube,
    number: '05',
    title: 'Compliance Testing',
    description: 'Electrical safety testing, environmental stress testing, and performance validation.',
    highlights: ['Safety testing', 'Stress testing', 'Firmware validation'],
  },
  {
    icon: Box,
    number: '06',
    title: 'Prototype Development',
    description: '3D-printed functional models, working engineering prototypes, and user testing.',
    highlights: ['3D printing', 'User testing', 'Pre-production approval'],
  },
  {
    icon: Palette,
    number: '07',
    title: 'Housing Design',
    description: 'Full 3D CAD modeling, DFM optimization, and injection molding tooling support.',
    highlights: ['CAD modeling', 'DFM optimization', 'Tooling support'],
  },
  {
    icon: Brush,
    number: '08',
    title: 'Branding & Identity',
    description: 'Logo design, brand guidelines, color schemes, typography, and trademark support.',
    highlights: ['Logo design', 'Brand guidelines', 'Trademark support'],
  },
  {
    icon: Package,
    number: '09',
    title: 'Packaging Design',
    description: 'Product box design, 3D visuals, instruction manuals, and print-ready files.',
    highlights: ['Box design', 'Instruction manuals', 'Print-ready files'],
  },
  {
    icon: Video,
    number: '10',
    title: '3D Visualization',
    description: 'Photorealistic renders, exploded views, 360° videos, and marketing content.',
    highlights: ['3D renders', 'Product videos', 'Marketing content'],
  },
  {
    icon: Globe,
    number: '11',
    title: 'Digital Presence',
    description: 'Website development, e-commerce setup, marketplace listing, and digital marketing.',
    highlights: ['Website dev', 'E-commerce', 'Marketplace listing'],
  },
  {
    icon: Rocket,
    number: '12',
    title: 'Launch & Growth',
    description: 'Launch campaigns, promotional strategies, and scaling support through global distribution.',
    highlights: ['Launch content', 'PR support', 'Global scaling'],
  },
];

// The signature experience: four stations on one assembly line. The left rail
// pins while the stations scroll past; the trace fills as the product advances.
const phases = [
  {
    label: 'Discover',
    range: [0, 2],
    blurb: 'Understand the user, validate the market and shape the product’s form.',
    image: photo('components'),
  },
  {
    label: 'Engineer',
    range: [3, 6],
    blurb: 'Hardware, firmware and validation — designed for manufacturing from day one.',
    image: photo('pcbChip'),
  },
  {
    label: 'Brand',
    range: [7, 9],
    blurb: 'Identity, packaging and visuals that make the product shelf-ready.',
    image: photo('packaging'),
  },
  {
    label: 'Launch',
    range: [10, 11],
    blurb: 'Digital presence and global distribution to scale the product.',
    image: photo('port'),
  },
];

const Process = () => {
  const gate = useAuthGate();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 0.55', 'end 0.7'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const fill = reduce ? scrollYProgress : progress;

  const phase = phases[active];

  const jumpTo = (i: number) => {
    document.getElementById(`phase-${i}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section id="process" className="section relative scroll-mt-24">
      <div className="container-site">
        <SectionHeader
          stage="04"
          stageLabel="The Assembly Line"
          eyebrow="Our Process"
          title="From Idea to"
          highlight="Market"
          description="Twelve steps, four stations, one accountable team. Scroll the line and watch a concept become a product."
          action={
            <a href="#contact" onClick={(e) => gate(e, '/#contact')} className="btn-primary">
              Start Your Project
              <ArrowUpRight size={16} />
            </a>
          }
        />

        {/* Mobile station strip — the pinned rail, condensed */}
        <div className="sticky top-[calc(68px+var(--announcement-h,0px))] z-20 -mx-5 mb-10 border-y border-border bg-background/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <span className="flex items-baseline gap-3">
              <span className="font-editorial text-xl italic text-primary">0{active + 1}</span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">{phase.label}</span>
            </span>
            <span className="relative h-px w-24 bg-border" aria-hidden="true">
              <motion.span className="absolute inset-y-0 left-0 w-full origin-left bg-primary" style={{ scaleX: fill }} />
            </span>
          </div>
        </div>

        <div ref={lineRef} className="relative lg:grid lg:grid-cols-12 lg:gap-14">
          {/* Pinned station rail (desktop) */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-[calc(110px+var(--announcement-h,0px))]">
              <span className="kicker">Station</span>
              <div className="relative mt-4 min-h-[190px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -20 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <span className="font-editorial text-[6.5rem] italic leading-[0.8] text-primary">0{active + 1}</span>
                    <h3 className="heading-editorial mt-3 text-5xl">{phase.label}</h3>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{phase.blurb}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Station trace — fills as the line advances */}
              <nav aria-label="Process stations" className="relative mt-8">
                <span className="absolute left-0 right-0 top-[5px] h-px bg-border" aria-hidden="true" />
                <motion.span
                  className="absolute left-0 right-0 top-[5px] h-px origin-left bg-primary"
                  style={{ scaleX: fill }}
                  aria-hidden="true"
                />
                <ol className="relative flex justify-between">
                  {phases.map((p, i) => (
                    <li key={p.label}>
                      <button
                        type="button"
                        onClick={() => jumpTo(i)}
                        aria-current={active === i ? 'step' : undefined}
                        className="group flex flex-col items-start gap-3"
                      >
                        <span
                          className={`h-[11px] w-[11px] rotate-45 border transition-colors duration-300 ${
                            i <= active ? 'border-primary bg-primary' : 'border-border bg-background group-hover:border-primary'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${active === i ? 'text-soft-green' : 'text-subtle group-hover:text-foreground'}`}>
                          {p.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Station visual — crossfades as the product advances */}
              <div className="media-frame mt-9 aspect-[4/3]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={active}
                    {...phase.image}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    alt={`${phase.label} station — ${phase.blurb}`}
                    loading="lazy"
                    decoding="async"
                    onError={onImgError}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.24em] text-soft-green">
                  Steps {String(phases[active].range[0] + 1).padStart(2, '0')}—{String(phases[active].range[1] + 1).padStart(2, '0')} / 12
                </span>
              </div>
            </div>
          </div>

          {/* The moving line — all twelve steps, grouped by station */}
          <div className="space-y-16 lg:col-span-8 lg:space-y-24">
            {phases.map((p, phaseIndex) => (
              <motion.div
                key={p.label}
                id={`phase-${phaseIndex}`}
                className="scroll-mt-40"
                onViewportEnter={() => setActive(phaseIndex)}
                viewport={{ margin: '-35% 0px -55% 0px' }}
              >
                <div className="mb-2 flex items-baseline gap-4 lg:hidden">
                  <span className="font-editorial text-3xl italic text-primary">0{phaseIndex + 1}</span>
                  <h3 className="heading-editorial text-3xl">{p.label}</h3>
                </div>
                <p className="mb-6 mt-3 text-sm text-muted-foreground lg:hidden">{p.blurb}</p>
                <ol>
                  {processSteps.slice(p.range[0], p.range[1] + 1).map((step, i) => (
                    <Reveal as="li" key={step.number} index={i % 3}>
                      <div className="group grid grid-cols-[3.2rem_1fr] gap-x-4 border-t border-border py-6 transition-colors duration-300 hover:bg-card/40 md:grid-cols-[4.5rem_1fr_auto] md:gap-x-7 md:py-7">
                        <span className="font-editorial text-3xl leading-none text-subtle transition-colors duration-300 group-hover:text-primary md:text-4xl">
                          {step.number}
                        </span>
                        <div>
                          <h4 className="font-display text-base font-semibold tracking-tight text-foreground md:text-lg">{step.title}</h4>
                          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                            {step.highlights.map((h) => (
                              <li key={h} className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
                                <span className="h-1 w-1 rotate-45 bg-primary" aria-hidden="true" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <step.icon className="hidden h-5 w-5 text-primary md:block" aria-hidden="true" />
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </motion.div>
            ))}
            <div className="border-t border-border pt-6" aria-hidden="true">
              <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-soft-green">
                <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
                End of line — product ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
