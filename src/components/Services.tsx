import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  Cpu,
  Settings,
  Layers,
  Zap,
  Shield,
  Package,
  PenTool,
  Code,
  Smartphone,
  TestTube,
  Palette,
  Truck,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { useServices } from '@/hooks/use-site-content';
import { getIcon } from '@/lib/icons';
import { serviceImage, onImgError } from '@/lib/media';
import { Reveal, SectionHeader } from '@/components/ui/section';
import { useAuthGate } from '@/context/AuthContext';

interface ServiceCard {
  icon: LucideIcon;
  slug: string;
  title: string;
  description: string;
  features: string[];
}

// Shown only when the admin backend cannot be reached. Live services are managed in the admin panel.
const fallbackServices: ServiceCard[] = [
  {
    icon: Cpu,
    slug: 'oem-manufacturing',
    title: 'OEM Manufacturing',
    description: 'Full-scale production of consumer electronics based on your specifications. From PCB assembly to final packaging with rigorous quality control.',
    features: ['PCB Assembly', 'Component Sourcing', 'Mass Production'],
  },
  {
    icon: Settings,
    slug: 'odm-solutions',
    title: 'ODM Solutions',
    description: 'End-to-end product development from concept to market. Our R&D team designs, engineers, and manufactures your vision into reality.',
    features: ['Product Design', 'Engineering', 'Manufacturing'],
  },
  {
    icon: Layers,
    slug: 'iot-development',
    title: 'IoT Product Development',
    description: 'Smart connected devices with cloud integration, firmware development, and mobile app connectivity for the modern connected world.',
    features: ['Cloud Integration', 'Firmware Dev', 'App Development'],
  },
  {
    icon: PenTool,
    slug: 'industrial-design',
    title: 'Industrial Design',
    description: 'Product shape development, ergonomics planning, aesthetic design with 3D sketching and material selection recommendations.',
    features: ['3D Modeling', 'Ergonomics', 'Aesthetics'],
  },
  {
    icon: Code,
    slug: 'embedded-engineering',
    title: 'Embedded Engineering',
    description: 'Firmware development, microcontroller selection, protocol integration, sensors and communication modules implementation.',
    features: ['Firmware', 'Protocols', 'Power Optimization'],
  },
  {
    icon: Smartphone,
    slug: 'software-development',
    title: 'Software Development',
    description: 'Mobile app development for iOS/Android, desktop applications, cloud backend systems, and API development for your products.',
    features: ['Mobile Apps', 'Web Apps', 'Cloud Backend'],
  },
  {
    icon: Zap,
    slug: 'rapid-prototyping',
    title: 'Rapid Prototyping',
    description: 'Quick turnaround 3D-printed functional models and working engineering prototypes. Validate concepts in days, not weeks.',
    features: ['3D Printing', 'Functional Models', 'Quick Iteration'],
  },
  {
    icon: TestTube,
    slug: 'compliance-testing',
    title: 'Compliance Testing',
    description: 'Electrical safety testing, environmental stress testing, performance validation, and firmware stability verification.',
    features: ['Safety Testing', 'Stress Testing', 'Certification'],
  },
  {
    icon: Shield,
    slug: 'quality-assurance',
    title: 'Quality Assurance',
    description: 'Rigorous ISO 9001:2015 certified testing and quality control at every production stage ensuring reliability and compliance.',
    features: ['ISO Certified', '100% QC', 'Reliability'],
  },
  {
    icon: Palette,
    slug: 'branding-packaging',
    title: 'Branding & Packaging',
    description: 'Complete brand identity creation, logo design, packaging design with 3D visuals, and print-ready marketing materials.',
    features: ['Logo Design', 'Packaging', 'Brand Guidelines'],
  },
  {
    icon: Package,
    slug: 'dfm-optimization',
    title: 'DFM Optimization',
    description: 'Design for Manufacturing optimization ensuring cost-effective production, tooling support for injection molding, and material selection.',
    features: ['Cost Optimization', 'Tooling Support', 'Material Selection'],
  },
  {
    icon: Truck,
    slug: 'global-export',
    title: 'Global Export',
    description: 'Export-ready production with international shipping, documentation support, and compliance with global market requirements.',
    features: ['Export Documentation', '50+ Countries', 'Compliance'],
  },
];

const Media = ({ service }: { service: ServiceCard }) => {
  const media = serviceImage(service.slug);
  return (
    <div className="media-frame aspect-[16/10] lg:aspect-[16/9]">
      <img
        {...media}
        sizes="(min-width: 1024px) 58vw, 100vw"
        alt=""
        loading="lazy"
        decoding="async"
        onError={onImgError}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" aria-hidden="true" />
    </div>
  );
};

/**
 * The capability ledger — full-width numbered rows. On fine pointers a photo
 * preview floats with the cursor; on touch, rows carry their own thumbnails.
 */
const CapabilityLedger = ({ services }: { services: ServiceCard[] }) => {
  const reduce = useReducedMotion();
  const [finePointer] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
  const [active, setActive] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 170, damping: 26, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 170, damping: 26, mass: 0.5 });
  const showPreview = finePointer && !reduce;

  const place = (clientX: number, clientY: number) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    px.set(Math.max(0, Math.min(clientX - r.left + 32, r.width - 316)));
    py.set(Math.max(0, Math.min(clientY - r.top - 112, r.height - 225)));
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseMove={(e) => showPreview && place(e.clientX, e.clientY)}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-b border-border">
        {services.map((service, index) => (
          <li key={service.slug || index}>
            <Link
              to={`/services/${service.slug}`}
              onMouseEnter={() => setActive(index)}
              onFocus={(e) => {
                setActive(index);
                if (showPreview) {
                  const r = e.currentTarget.getBoundingClientRect();
                  place(r.right - 340, r.top + 112);
                }
              }}
              onBlur={() => setActive(null)}
              className="group relative grid grid-cols-[2.6rem_1fr_auto] items-center gap-4 border-t border-border py-5 pr-1 transition-colors duration-300 hover:bg-card/40 md:grid-cols-[4rem_1fr_auto] md:gap-8 md:py-7"
            >
              <span className="font-editorial text-xl text-subtle transition-colors duration-300 group-hover:text-primary md:text-2xl">
                {String(index + 3).padStart(2, '0')}
              </span>
              <span className="flex min-w-0 items-center gap-4 md:gap-6">
                <span className="media-frame h-14 w-14 shrink-0 sm:h-16 sm:w-16 lg:hidden">
                  <img {...serviceImage(service.slug)} sizes="64px" alt="" loading="lazy" decoding="async" onError={onImgError} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold tracking-tight text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-soft-green md:text-xl lg:text-2xl">
                    {service.title}
                  </span>
                  <span className="mt-1 block truncate text-sm text-muted-foreground">{service.description}</span>
                  {service.features?.length > 0 && (
                    <span className="mt-2 hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle lg:block">
                      {service.features.slice(0, 3).join(' · ')}
                    </span>
                  )}
                </span>
              </span>
              <ArrowUpRight
                size={20}
                className="text-subtle transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                aria-hidden="true"
              />
              <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-[width] duration-500 group-hover:w-full" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      {/* Floating preview — pointer-following, spring-smoothed */}
      {showPreview && (
        <motion.div
          className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[300px] lg:block"
          style={{ x: sx, y: sy }}
          aria-hidden="true"
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="media-frame aspect-[4/3] border border-border shadow-[var(--shadow-lg)]"
              >
                <img {...serviceImage(services[active].slug)} sizes="300px" alt="" loading="lazy" decoding="async" onError={onImgError} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-4 pb-3 pt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-soft-green">
                  {services[active].title}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

const Services = () => {
  const gate = useAuthGate();
  const { data, isError } = useServices();
  const services: ServiceCard[] | null = data
    ? data.map((s) => ({ ...s, icon: getIcon(s.icon, Cpu) }))
    : isError
      ? fallbackServices
      : null;

  return (
    <section id="services" className="section section-alt relative">
      <div className="container-site">
        <SectionHeader
          stage="03"
          stageLabel="Capabilities"
          eyebrow="Our Services"
          title="Comprehensive"
          highlight="Solutions"
          description="From concept to consumer — we provide end-to-end electronics manufacturing solutions tailored to bring your innovative products to market faster with uncompromising quality."
          action={
            <a href="#contact" onClick={(e) => gate(e, '/#contact')} className="btn-secondary">
              Discuss Your Project
              <ArrowUpRight size={16} />
            </a>
          }
        />

        {!services && (
          <div className="grid gap-5 sm:grid-cols-2" aria-hidden="true">
            <div className="aspect-[16/9] animate-pulse bg-elevated" />
            <div className="aspect-[16/9] animate-pulse bg-elevated" />
          </div>
        )}

        {/* Editorial features — the first two services lead the story */}
        <div className="space-y-20 md:space-y-28">
          {services?.slice(0, 2).map((service, index) => (
            <Reveal as="article" key={service.slug || index} className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Media service={service} />
              </div>
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-4">
                  <span className="font-editorial text-3xl text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <span className="h-px w-14 bg-primary/60" />
                  <service.icon className="h-5 w-5 text-soft-green" aria-hidden="true" />
                </div>
                <h3 className="heading-editorial mt-6 text-[clamp(2.2rem,4vw,3.6rem)]">{service.title}</h3>
                <p className="lead mt-5 text-pretty">{service.description}</p>
                {service.features?.length > 0 && (
                  <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                        <span className="h-1 w-1 rotate-45 bg-primary" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                <Link to={`/services/${service.slug}`} className="link-arrow mt-8">
                  Explore this service
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* The rest as an interactive capability ledger, not repeated cards */}
        {services && services.length > 2 && (
          <div className="mt-20 md:mt-28">
            <div className="flex items-center justify-between pb-5">
              <span className="kicker">The full capability index</span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-subtle lg:block">Hover to preview · Click to explore</span>
              <span className="h-px w-24 bg-primary lg:hidden" />
            </div>
            <CapabilityLedger services={services.slice(2)} />
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
