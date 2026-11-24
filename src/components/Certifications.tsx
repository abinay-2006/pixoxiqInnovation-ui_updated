import { useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { Award, Shield, Factory, Globe, ExternalLink, Images, ChevronLeft, ChevronRight, Maximize2, X, type LucideIcon } from 'lucide-react';
import { useCertificateImages, useCertificates } from '@/hooks/use-site-content';
import { getIcon } from '@/lib/icons';
import { SectionHeader } from '@/components/ui/section';
import type { ApiCertificateImage } from '@/lib/api';
import { onImgError, safeImageUrl } from '@/lib/media';

interface CertificationCard {
  id?: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  credentialUrl?: string;
}

// Shown only when the admin backend cannot be reached. Live certificates are managed in the admin panel.
const fallbackCertifications: CertificationCard[] = [
  {
    icon: Shield,
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management',
    description: 'Internationally recognized quality management system certification ensuring consistent quality in all our processes.',
  },
  {
    icon: Award,
    title: 'TUV Certified',
    subtitle: 'Product Safety',
    description: 'TUV certification guarantees our products meet the highest safety and quality standards in the industry.',
  },
  {
    icon: Factory,
    title: 'Make in India',
    subtitle: 'Government Initiative',
    description: 'Proud contributor to the Make in India initiative, manufacturing world-class electronics domestically.',
  },
  {
    icon: Globe,
    title: 'Make in Kerala',
    subtitle: 'Regional Excellence',
    description: 'Supporting Kerala\'s industrial growth while maintaining global standards in electronics manufacturing.',
  },
];

const capabilities = [
  'Full-fledged Manufacturing Units',
  'In-house R&D Department',
  'Design for Manufacturing (DFM)',
  'High-Standard Quality Checks',
  'Export-Ready Production',
  'Rapid Prototyping Facilities',
  'PCB Assembly Lines',
  'Automated Testing Systems',
];

// One certification box. When it has real certificate images, clicking it flips the box
// over to show them (with previous / next for several). Without images it does nothing.
const CertificationBox = ({
  cert,
  images,
  onZoom,
}: {
  cert: CertificationCard;
  images: ApiCertificateImage[];
  onZoom: (img: ApiCertificateImage) => void;
}) => {
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const safeIndex = Math.min(index, Math.max(count - 1, 0));
  const current = images[safeIndex];
  const currentImage = current ? safeImageUrl(current.imageUrl) : undefined;

  const flip = () => {
    if (count) setFlipped((f) => !f);
  };
  const step = (e: MouseEvent, dir: number) => {
    e.stopPropagation();
    setIndex((i) => (i + dir + count) % count);
  };

  return (
    <div className={`group [perspective:1200px] ${count ? 'cursor-pointer' : ''}`}>
      <div
        role={count ? 'button' : undefined}
        tabIndex={count ? 0 : undefined}
        aria-pressed={count ? flipped : undefined}
        aria-label={count ? `${cert.title}: ${flipped ? 'hide' : 'show'} certificate` : undefined}
        onClick={flip}
        onKeyDown={(e) => {
          if (count && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            flip();
          }
        }}
        className="relative h-full transition-transform duration-700 ease-out [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}
      >
        {/* Front */}
        <div
          className={`flex h-full flex-col border border-border bg-card p-6 text-left transition-all duration-300 [backface-visibility:hidden] ${
            count ? 'hover-lift hover:border-primary/40' : ''
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <cert.icon className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="kicker">Credential</span>
          </div>

          {/* Content */}
          <h3 className="font-editorial text-3xl leading-tight text-foreground transition-colors group-hover:text-soft-green">
            {cert.title}
          </h3>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{cert.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
          {cert.credentialUrl && (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 mt-4 text-xs text-primary hover:underline"
            >
              Verify certificate <ExternalLink className="w-3 h-3" />
            </a>
          )}
          {count > 0 && (
            <div className="mt-4 flex">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary/90 group-hover:text-primary">
                <Images className="w-3.5 h-3.5" />
                View certificate{count > 1 ? `s (${count})` : ''}
              </span>
            </div>
          )}
        </div>

        {/* Back: the real certificate */}
        {current && currentImage && (
          <div className="absolute inset-0 glass-card p-3 flex flex-col [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-white">
              <img
                key={current.id}
                src={currentImage}
                alt={current.title || cert.title}
                loading="lazy"
                onError={onImgError}
                className="max-h-full max-w-full object-contain p-2 animate-in fade-in zoom-in-95 duration-300"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(current);
                }}
                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                aria-label="View full size"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => step(e, -1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white hover:bg-primary transition-colors"
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => step(e, 1)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/60 text-white hover:bg-primary transition-colors"
                    aria-label="Next certificate"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-foreground truncate">{current.title || cert.title}</span>
              <span className="shrink-0 text-muted-foreground">
                {count > 1 ? `${safeIndex + 1} / ${count} · ` : ''}
                <span className="text-primary">Tap to flip back</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Certifications = () => {
  const { data, isError } = useCertificates();
  const { data: images } = useCertificateImages();
  const [zoomed, setZoomed] = useState<ApiCertificateImage | null>(null);
  const zoomedImage = zoomed ? safeImageUrl(zoomed.imageUrl) : undefined;

  // Real certificate images grouped by the certification they belong to
  const imagesFor = (id?: string) =>
    id ? (images ?? []).filter((img) => img.certificate === id && safeImageUrl(img.imageUrl)) : [];

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);
  const certifications: CertificationCard[] | null = data
    ? data.map((c) => ({
        id: c.id,
        icon: getIcon(c.icon),
        title: c.title,
        subtitle: c.subtitle,
        description: c.description,
        credentialUrl: c.credentialUrl,
      }))
    : isError
      ? fallbackCertifications
      : null;

  return (
    <section id="certifications" className="section surface-light relative overflow-hidden">

      <div className="container-site relative z-10">
        <SectionHeader
          stage="07"
          stageLabel="Credentials"
          eyebrow="Certifications & Capabilities"
          title="Quality Certified,"
          highlight="Globally Trusted"
          description="Our certifications and infrastructure reflect our commitment to delivering world-class electronics manufacturing solutions."
        />

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 md:mb-16">
          {!certifications &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border border-border bg-card/60 p-6 animate-pulse">
                <div className="w-20 h-20 bg-secondary mx-auto mb-6" />
                <div className="h-5 w-2/3 bg-secondary mx-auto mb-3" />
                <div className="h-4 w-full bg-secondary mb-2" />
                <div className="h-4 w-4/5 bg-secondary mx-auto" />
              </div>
            ))}
          {certifications?.map((cert, index) => (
            <CertificationBox key={cert.id ?? index} cert={cert} images={imagesFor(cert.id)} onZoom={setZoomed} />
          ))}
        </div>

        {/* Full-size view of one certificate */}
        {/* Rendered into <body> so no parent transform, overflow or header can clip it */}
        {zoomed && zoomedImage &&
          createPortal(
            <div
              className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-3 p-4 sm:p-8 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200"
              onClick={() => setZoomed(null)}
              role="dialog"
              aria-modal="true"
              aria-label={zoomed.title || 'Certificate'}
            >
              <button
                type="button"
                onClick={() => setZoomed(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={zoomedImage}
                alt={zoomed.title || 'Certificate'}
                onError={onImgError}
                onClick={(e) => e.stopPropagation()}
                className="block w-auto h-auto max-w-[95vw] max-h-[85vh] object-contain rounded-lg bg-white shadow-2xl animate-in zoom-in-90 duration-300"
              />
              {zoomed.title && <p className="text-white/90 text-sm text-center">{zoomed.title}</p>}
            </div>,
            document.body
          )}

        {/* Capabilities Section */}
        <div className="border border-border bg-card p-6 sm:p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Content */}
            <div>
              <span className="eyebrow">Our Infrastructure</span>
              <h3 className="heading-editorial mt-6 text-[clamp(2rem,3.4vw,3.2rem)]">
                World-Class <span className="italic text-soft-green">Manufacturing</span> Infrastructure
              </h3>
              <p className="lead mt-6">
                Our state-of-the-art facilities are equipped with cutting-edge technology
                and experienced professionals, enabling us to deliver exceptional products from concept to completion.
              </p>

              {/* Stats */}
              <dl className="mt-10 grid grid-cols-3 gap-px border border-border bg-border">
                <div className="flex flex-col-reverse bg-elevated p-4 sm:p-5">
                  <dt className="mt-1 text-xs sm:text-sm text-muted-foreground">Production</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-foreground">24/7</dd>
                </div>
                <div className="flex flex-col-reverse bg-elevated p-4 sm:p-5">
                  <dt className="mt-1 text-xs sm:text-sm text-muted-foreground">Quality Check</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-foreground">100%</dd>
                </div>
                <div className="flex flex-col-reverse bg-elevated p-4 sm:p-5">
                  <dt className="mt-1 text-xs sm:text-sm text-muted-foreground">Countries</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-bold text-foreground">50+</dd>
                </div>
              </dl>
            </div>

            {/* Right - Capabilities List */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
              {capabilities.map((capability, index) => (
                <li key={index} className="flex items-center gap-3 bg-elevated px-4 py-5">
                  <span className="font-editorial text-lg text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-foreground">{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
