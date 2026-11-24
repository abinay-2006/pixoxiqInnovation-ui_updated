import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, ChevronRight } from 'lucide-react';
import { getServiceBySlug, getRelatedServices, ServiceSection, ServiceData } from '@/data/services';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DynamicServiceDetail from '@/components/DynamicServiceDetail';
import { useService } from '@/hooks/use-site-content';
import { useAuthGate } from '@/context/AuthContext';
import { serviceImage, onImgError, optimized } from '@/lib/media';

// Hero Section Component
const HeroSection = ({ section, service }: { section: ServiceSection; service: ServiceData }) => {
  const gate = useAuthGate();
  const IconComponent = service.icon;
  const media = serviceImage(service.slug);

  return (
    <section className="relative overflow-hidden pb-0 pt-32 md:pt-40">
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} aria-hidden="true" />
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />

      <div className="container-site relative">
        <nav aria-label="Breadcrumb" className="mb-10 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-subtle">
          <Link to="/" className="hover:text-soft-green">Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link to="/#services" className="hover:text-soft-green">Services</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="text-soft-green" aria-current="page">{service.title}</span>
        </nav>

        <div className="max-w-[1100px]">
          <div className="flex items-center gap-4">
            <IconComponent className="h-5 w-5 text-primary" aria-hidden="true" />
            <span className="font-editorial text-xl italic text-soft-green md:text-2xl">{section.subtitle}</span>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-foreground text-balance">
            {section.title}
          </h1>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="lead max-w-xl text-pretty">{section.description}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact-section"
                onClick={(e) => gate(e, `${window.location.pathname}#contact-section`)}
                className="btn-primary"
              >
                Start Your Project
                <ArrowRight size={17} />
              </a>
              <Link to="/#services" className="btn-secondary">
                <ArrowLeft size={16} />
                Back to Services
              </Link>
            </div>
          </div>
        </div>

        <div className="media-frame mt-14 aspect-[16/10] w-full md:aspect-[21/9]">
          <img {...media} sizes="100vw" alt={`${service.title} — manufacturing and engineering`} decoding="async" onError={onImgError} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

// Feature Section - Right aligned (image placeholder on right)
const FeatureRightSection = ({ section }: { section: ServiceSection }) => (
  <section className="section relative overflow-hidden">
    
    <div className="container-site">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Content - Left */}
        <div className="order-2 lg:order-1">
          <span className="eyebrow mb-4">
            {section.subtitle}
          </span>
          <h2 className="heading-editorial mb-6">{section.title}</h2>
          <p className="lead mb-8 max-w-xl">{section.description}</p>
          
          {section.features && (
            <div className="border-t border-border">
              {section.features.map((feature, index) => (
                <div key={index} className="flex gap-5 border-b border-border py-5">
                  <span className="font-editorial text-xl text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">{feature.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Visual - Right */}
        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="media-frame aspect-square">
              {section.image ? (
                <img
                  {...optimized(section.image)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  onError={onImgError}
                  alt={section.title ?? 'Service image'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid-bg h-full w-full opacity-70" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Feature Section - Left aligned (image placeholder on left)
const FeatureLeftSection = ({ section }: { section: ServiceSection }) => (
  <section className="section section-alt relative overflow-hidden">
    
    <div className="container-site">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Visual - Left */}
        <div>
          <div className="relative">
            <div className="media-frame aspect-square">
              {section.image ? (
                <img
                  {...optimized(section.image)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  onError={onImgError}
                  alt={section.title ?? 'Service image'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid-bg h-full w-full opacity-70" />
              )}
            </div>
          </div>
        </div>

        {/* Content - Right */}
        <div>
          <span className="eyebrow mb-4">
            {section.subtitle}
          </span>
          <h2 className="heading-editorial mb-6">{section.title}</h2>
          <p className="lead mb-8 max-w-xl">{section.description}</p>
          
          {section.features && (
            <div className="grid gap-px bg-border sm:grid-cols-2">
              {section.features.map((feature, index) => (
                <div key={index} className="bg-background p-5">
                  <span className="font-editorial text-lg text-primary">{String(index + 1).padStart(2, '0')}</span>
                  <h4 className="mt-3 font-display font-semibold text-foreground">{feature.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);

// Feature Center Section — a typographic pause, not a centered block
const FeatureCenterSection = ({ section }: { section: ServiceSection }) => (
  <section className="section relative overflow-hidden">
    <div className="container-site relative z-10">
      <div className="grid gap-10 border-t border-border pt-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="eyebrow mb-5">{section.subtitle}</span>
          <h2 className="heading-editorial italic text-soft-green text-balance">{section.title}</h2>
        </div>
        <div className="lg:col-span-5">
          <span className="mb-6 block h-px w-16 bg-primary" aria-hidden="true" />
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{section.description}</p>
        </div>
      </div>
    </div>
  </section>
);

// Stats Section
const StatsSection = ({ section }: { section: ServiceSection }) => (
  <section className="section relative overflow-hidden bg-secondary/50">
    
    <div className="container-site relative z-10">
      <div className="grid grid-cols-2 border-t border-border lg:grid-cols-4">
        {section.stats?.map((stat, index) => (
          <div key={index} className="border-b border-border px-4 py-8 lg:border-b-0 lg:px-8">
            <div className="font-editorial text-4xl text-foreground md:text-5xl">{stat.value}</div>
            <div className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-soft-green">{stat.label}</div>
            {stat.description && <p className="mt-2 text-sm text-muted-foreground">{stat.description}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Process Section
const ProcessSection = ({ section }: { section: ServiceSection }) => (
  <section className="section relative overflow-hidden">
    
    <div className="container-site relative z-10">
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="eyebrow mb-4">The route</span>
          <h2 className="heading-editorial">{section.title}</h2>
        </div>
        <span className="hidden text-[10px] uppercase tracking-[0.2em] text-subtle md:block">
          {String(section.features?.length ?? 0).padStart(2, '0')} steps · one line
        </span>
      </div>

      <div className="border-t border-border">
        {section.features?.map((step, index) => (
          <div key={index} className="group relative grid grid-cols-[3.2rem_1fr] gap-6 border-b border-border py-7 transition-colors duration-300 hover:bg-card/40 sm:gap-10 md:grid-cols-[4.5rem_1fr]">
            <span className="font-editorial text-3xl text-subtle transition-colors group-hover:text-primary">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="max-w-2xl">
              <h4 className="font-display text-lg font-semibold text-foreground">{step.title}</h4>
              <p className="mt-2 text-muted-foreground">{step.description}</p>
            </div>
            <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-[width] duration-500 group-hover:w-full" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Deliverables Section
const DeliverablesSection = ({ section }: { section: ServiceSection }) => (
  <section className="section section-alt relative overflow-hidden">
    
    <div className="container-site relative z-10">
      <div className="mb-12">
        <span className="eyebrow mb-4">In the box</span>
        <h2 className="heading-editorial">{section.title}</h2>
      </div>

      <div className="grid gap-x-14 sm:grid-cols-2">
        {section.features?.map((item, index) => (
          <div key={index} className="group grid grid-cols-[3rem_1fr] gap-5 border-t border-border py-7">
            <span className="font-editorial text-2xl text-subtle transition-colors group-hover:text-primary">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h4 className="font-display font-semibold text-foreground">{item.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// CTA Section
const CTASection = ({ section }: { section: ServiceSection }) => (
  <section id="contact-section" className="section relative overflow-hidden border-y border-border bg-surface">
    <div className="rule-green absolute left-0 right-0 top-0" />
    <div className="container-site relative z-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="kicker">Next station</span>
          <h2 className="heading-editorial mt-4 text-balance">{section.title}</h2>
        </div>
        <div className="lg:col-span-5">
          <p className="lead">{section.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/#contact" className="btn-primary">
              Contact Us
              <ArrowRight size={18} />
            </Link>
            <Link to="/#services" className="btn-secondary">
              Explore More Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Related Services Section
const RelatedServicesSection = ({ relatedServices }: { relatedServices: ServiceData[] }) => (
  <section className="section section-alt relative overflow-hidden">
    <div className="container-site">
      <span className="eyebrow">Continue exploring</span>
      <h3 className="heading-editorial mt-5">Related <span className="italic text-soft-green">services</span></h3>

      <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
        {relatedServices.map((service, i) => {
          const IconComponent = service.icon;
          return (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="group flex flex-col bg-background p-7 transition-colors hover:bg-card"
            >
              <span className="flex items-start justify-between gap-4">
                <IconComponent className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="font-editorial text-xl text-subtle transition-colors group-hover:text-primary">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <h4 className="mt-7 font-display text-lg font-semibold text-foreground transition-colors group-hover:text-soft-green">
                {service.title}
              </h4>
              <p className="mt-2 text-sm text-muted-foreground">{service.shortDescription}</p>
              <span className="link-arrow mt-auto pt-6">
                Learn more
                <ChevronRight size={14} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

// Section Renderer
const renderSection = (section: ServiceSection, index: number, service: ServiceData) => {
  switch (section.type) {
    case 'hero':
      return <HeroSection key={index} section={section} service={service} />;
    case 'feature-right':
      return <FeatureRightSection key={index} section={section} />;
    case 'feature-left':
      return <FeatureLeftSection key={index} section={section} />;
    case 'feature-center':
      return <FeatureCenterSection key={index} section={section} />;
    case 'stats':
      return <StatsSection key={index} section={section} />;
    case 'process':
      return <ProcessSection key={index} section={section} />;
    case 'deliverables':
      return <DeliverablesSection key={index} section={section} />;
    case 'cta':
      return <CTASection key={index} section={section} />;
    default:
      return null;
  }
};

// Main ServiceDetail Component
const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  // Services added from the admin panel have no hand-built page: load them from the API
  const { data: apiService, isLoading: apiLoading } = useService(slug, !service);

  // Scroll to top when component mounts or slug changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service && apiLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      </main>
    );
  }

  if (!service && apiService) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <DynamicServiceDetail service={apiService} />
        <Footer />
      </main>
    );
  }

  if (!service) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="font-display text-4xl font-bold mb-4">Service Not Found</h1>
            <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
            <Link
              to="/#services"
              className="btn-primary"
            >
              <ArrowLeft size={16} />
              Back to Services
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const relatedServices = getRelatedServices(service.relatedServices);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Render all sections */}
      {service.sections.map((section, index) => renderSection(section, index, service))}
      
      {/* Related Services */}
      {relatedServices.length > 0 && (
        <RelatedServicesSection relatedServices={relatedServices} />
      )}
      
      <Footer />
    </main>
  );
};

export default ServiceDetail;
