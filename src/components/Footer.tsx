import { Linkedin, Instagram, Facebook, Mail, MapPin, Phone, ShieldCheck, Award, Factory, Bot, ArrowUpRight } from 'lucide-react';
import logo from '@/assets/logo.png';
import NewsletterSignup from '@/components/NewsletterSignup';
import { openCookieSettings } from '@/lib/cookieConsent';

const MAPS_URL =
  'https://www.google.com/maps/place/pixoxiq+Innovations+Pvt+Ltd/@10.7742889,76.0438287,17.14z/data=!4m14!1m7!3m6!1s0x3ba7b93e5bf1d0af:0xa9a89e70c7111abe!2spixoxiq+Innovations+Pvt+Ltd!8m2!3d10.7743138!4d76.043856!16s%2Fg%2F11wqy_kk2b!3m5!1s0x3ba7b93e5bf1d0af:0xa9a89e70c7111abe!8m2!3d10.7743138!4d76.043856!16s%2Fg%2F11wqy_kk2b?entry=ttu&g_ep=EgoyMDI2MTAyOC4wIKXMDSoASAFQAw%3D%3D';

const companyLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Our Process', href: '/#process' },
  { label: 'Careers', href: '/careers' },
  { label: 'FAQ', href: '/#faq' },
];

const serviceLinks = [
  { label: 'OEM Manufacturing', href: '/services/oem-manufacturing' },
  { label: 'ODM Solutions', href: '/services/odm-solutions' },
  { label: 'IoT Development', href: '/services/iot-development' },
  { label: 'Rapid Prototyping', href: '/services/rapid-prototyping' },
  { label: 'Quality Assurance', href: '/services/quality-assurance' },
  { label: 'Global Export', href: '/services/global-export' },
];

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/pixoxiq-innovations-pvt-ltd/home/', icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/pixoxiq__/', icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/pixoxiq', icon: Facebook },
  { label: 'Email', href: 'mailto:info@pixoxiq.com', icon: Mail },
];

const badges = [
  { icon: ShieldCheck, label: 'ISO 9001:2015' },
  { icon: Award, label: 'TUV' },
  { icon: Factory, label: 'Make in India' },
];

const linkCls = 'text-sm text-muted-foreground transition-colors hover:text-soft-green';

const FooterColumn = ({ title, links }: { title: string; links: { label: string; href: string }[] }) => (
  <nav aria-label={title}>
    <h4 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">{title}</h4>
    <ul className="mt-6 space-y-3.5">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className={linkCls}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

const Footer = () => (
  <footer className="relative border-t border-border bg-background pt-0 text-foreground">
    <div className="rule-green absolute left-0 right-0 top-0" />
    <div className="container-site">
      <NewsletterSignup />

      <div className="grid gap-12 border-b border-border py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-4 lg:pr-10">
          <a href="/#home" aria-label="PIXOXIQ Innovations — home" className="inline-block">
            <img src={logo} alt="Pixoxiq Innovations" className="h-10 w-auto" loading="lazy" />
          </a>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Premier consumer electronics manufacturer and end-to-end solution provider. Transforming ideas into market-ready products.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Certifications">
            {badges.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 border border-border px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-subtle">
                <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <ul className="mt-7 flex gap-2" aria-label="Social media">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-border text-subtle transition-colors hover:border-primary hover:text-soft-green"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <FooterColumn title="Company" links={companyLinks} />
        </div>
        <div className="lg:col-span-3">
          <FooterColumn title="Services" links={serviceLinks} />
        </div>

        {/* Contact */}
        <div className="sm:col-span-2 lg:col-span-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground">Contact</h4>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href="mailto:info@pixoxiq.com" className={linkCls}>
                info@pixoxiq.com
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <a href="tel:+919633507369" className={linkCls}>
                  +91 96335 07369
                </a>
                <a href="tel:+917356436944" className={linkCls}>
                  +91 73564 36944
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Thrithala, Palakkad, Kerala, India
              </a>
            </li>
          </ul>

          <a
            href="https://pixpi-pixoxiq.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 flex items-center gap-3 border border-border p-3 transition-colors hover:border-primary"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-elevated">
              <Bot className="h-4 w-4 text-primary" aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-subtle">AI Agent</span>
              <span className="block text-sm font-semibold text-foreground group-hover:text-soft-green">Talk with our Agent</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-subtle group-hover:text-soft-green" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Oversized original wordmark — typography as brand asset */}
      <div className="group overflow-hidden py-8 md:py-12" aria-hidden="true">
        <div className="flex items-center gap-4 pb-6">
          <span className="kicker">Beyond ideas. Into reality.</span>
          <span className="relative h-px flex-1 bg-border">
            <span className="absolute inset-y-0 left-0 w-0 bg-primary transition-[width] duration-700 group-hover:w-full" />
          </span>
          <span className="h-1.5 w-1.5 rotate-45 border border-primary" />
        </div>
        <p className="select-none font-display font-extrabold uppercase text-[clamp(3.4rem,14vw,13.5rem)] leading-[0.8] tracking-[-0.04em] text-white/[0.05] transition-colors duration-700 group-hover:text-white/[0.09]">
          PIXOXIQ
        </p>
      </div>

      <div className="flex flex-col gap-4 border-t border-border py-7 text-xs text-subtle md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Pixoxiq Innovations Pvt. Ltd. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>Made in India · Built for the world</span>
          <button type="button" onClick={openCookieSettings} className="underline-offset-4 transition-colors hover:text-soft-green hover:underline">
            Privacy &amp; Cookie settings
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
