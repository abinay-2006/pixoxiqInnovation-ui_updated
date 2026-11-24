import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu } from 'lucide-react';
import type { ApiService } from '@/lib/api';
import { getIcon } from '@/lib/icons';
import { useAuthGate } from '@/context/AuthContext';

// Detail page for services created in the admin panel that have no hand-built page in data/services.ts
const DynamicServiceDetail = ({ service }: { service: ApiService }) => {
  const gate = useAuthGate();
  const Icon = getIcon(service.icon, Cpu);
  const paragraphs = (service.content || service.description)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <section className="relative overflow-hidden pb-0 pt-32 md:pt-40">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} aria-hidden="true" />
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
        <div className="container-site relative">
          <Link to="/#services" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle transition-colors hover:text-soft-green">
            <ArrowLeft size={15} />
            Back to Services
          </Link>
          <div className="mt-12 max-w-4xl">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
            <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.04em] text-foreground text-balance">{service.title}</h1>
            <p className="lead mt-8 max-w-2xl">{service.description}</p>
          </div>
          <div className="rule-green mt-14" />
        </div>
      </section>

      <section className="section relative">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-20">
            <div className="space-y-6 lg:col-span-2">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </div>
            {service.features.length > 0 && (
              <aside className="h-fit border border-border bg-card p-7 lg:sticky lg:top-28">
                <span className="kicker">What's included</span>
                <ul className="mt-6 border-t border-border">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 border-b border-border py-4 text-sm text-foreground">
                      <span className="h-1 w-1 rotate-45 bg-primary" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>

      <section className="section section-alt border-t border-border text-center">
        <div className="container-site">
          <span className="eyebrow">Next step</span>
          <h2 className="heading-editorial mt-6">
            Interested in <span className="italic text-soft-green">{service.title}</span>?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/#contact" onClick={(e) => gate(e, '/#contact')} className="btn-primary">
              Start Your Project
              <ArrowRight size={17} />
            </Link>
            <Link to="/#services" className="btn-secondary">
              All services
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default DynamicServiceDetail;
