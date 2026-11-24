import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import logo from '@/assets/logo.png';
import { useAuth, useAuthGate } from '@/context/AuthContext';
import AnnouncementBar from '@/components/AnnouncementBar';
import { useServices } from '@/hooks/use-site-content';
import { cn } from '@/lib/utils';

// Used for the Services dropdown until (or if) the admin-managed list cannot be loaded
const FALLBACK_SERVICE_LINKS = [
  { slug: 'oem-manufacturing', title: 'OEM Manufacturing' },
  { slug: 'odm-solutions', title: 'ODM Solutions' },
  { slug: 'iot-development', title: 'IoT Product Development' },
  { slug: 'industrial-design', title: 'Industrial Design' },
  { slug: 'embedded-engineering', title: 'Embedded Engineering' },
  { slug: 'software-development', title: 'Software Development' },
  { slug: 'rapid-prototyping', title: 'Rapid Prototyping' },
  { slug: 'quality-assurance', title: 'Quality Assurance' },
];

type NavItem = { name: string; hash: string; isPage?: boolean; path?: string; dropdown?: boolean };

const navLinks: NavItem[] = [
  { name: 'Home', hash: 'home' },
  { name: 'About', hash: 'about' },
  { name: 'Services', hash: 'services', dropdown: true },
  { name: 'Process', hash: 'process' },
  { name: 'Careers', hash: 'careers', isPage: true, path: '/careers' },
  { name: 'Contact', hash: 'contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number>();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const gate = useAuthGate();
  const { data: services } = useServices();
  const serviceLinks = (services?.length ? services : FALLBACK_SERVICE_LINKS).map((s) => ({ slug: s.slug, title: s.title }));

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setServicesOpen(false);
  };

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!gate(e, '/#contact')) {
      closeMenus();
      return;
    }
    handleNavClick(e, 'contact');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMenus();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string, isPage?: boolean, path?: string) => {
    e.preventDefault();
    if (isPage && path) {
      navigate(path);
      closeMenus();
      return;
    }
    navigate(`/#${hash}`);
    closeMenus();
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenus();
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const goLogin = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenus();
    navigate('/login', { state: { redirectTo: `${location.pathname}${location.hash}` } });
  };

  const isActive = (link: NavItem) =>
    link.isPage ? location.pathname.startsWith(link.path!) : link.dropdown && location.pathname.startsWith('/services');

  const openDropdown = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120);
  };

  const solid = isScrolled || isMobileMenuOpen;

  return (
    <>
      <AnnouncementBar />
      <header
        style={{ top: 'var(--announcement-h, 0px)' }}
        className={cn(
          'fixed left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
          solid ? 'border-b border-border bg-background/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-site">
          <div className={cn('flex items-center justify-between gap-6 transition-[height] duration-500', isScrolled ? 'h-[68px]' : 'h-[88px]')}>
            <a href="/" onClick={handleLogoClick} className="relative z-10 shrink-0" aria-label="PIXOXIQ Innovations — home">
              <img src={logo} alt="Pixoxiq Innovations" className="h-9 w-auto md:h-10" />
            </a>

            <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleClose}
                    onBlur={(e) => {
                      if (!dropdownRef.current?.contains(e.relatedTarget as Node)) setServicesOpen(false);
                    }}
                  >
                    <div className="flex items-center">
                      <a
                        href={`/#${link.hash}`}
                        onClick={(e) => handleNavClick(e, link.hash)}
                        className={cn(
                          'group relative py-2 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors',
                          isActive(link) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {link.name}
                        <span className={cn('absolute -bottom-0.5 left-0 h-px bg-primary transition-all duration-300', isActive(link) ? 'w-full' : 'w-0 group-hover:w-full')} />
                      </a>
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-haspopup="true"
                        aria-controls="services-menu"
                        aria-label="Show services"
                        onClick={() => setServicesOpen((o) => !o)}
                        className="p-1.5 text-subtle transition-colors hover:text-soft-green"
                      >
                        <ChevronDown size={14} className={cn('transition-transform duration-200', servicesOpen && 'rotate-180')} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          id="services-menu"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[600px] -translate-x-1/2 pt-3"
                        >
                          <div className="overflow-hidden border border-border bg-elevated shadow-[var(--shadow-lg)]">
                            <div className="flex items-center justify-between border-b border-border px-6 py-4">
                              <span className="kicker">Capabilities / 01—12</span>
                              <span className="h-px w-16 bg-primary" />
                            </div>
                            <ul className="grid grid-cols-2 gap-px bg-border">
                              {serviceLinks.slice(0, 12).map((s, i) => (
                                <li key={s.slug} className="bg-elevated">
                                  <Link
                                    to={`/services/${s.slug}`}
                                    onClick={closeMenus}
                                    className="group flex items-center justify-between gap-3 px-6 py-3.5 text-[13px] text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                                  >
                                    <span className="flex items-baseline gap-3">
                                      <span className="font-editorial text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
                                      {s.title}
                                    </span>
                                    <ArrowUpRight size={14} className="text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <a
                              href="/#services"
                              onClick={(e) => handleNavClick(e, 'services')}
                              className="flex items-center justify-between border-t border-border bg-background/50 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-soft-green transition-colors hover:text-foreground"
                            >
                              View all services
                              <ArrowUpRight size={16} />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={link.name}
                    href={link.isPage ? link.path : `/#${link.hash}`}
                    onClick={(e) => handleNavClick(e, link.hash, link.isPage, link.path)}
                    aria-current={isActive(link) ? 'page' : undefined}
                    className={cn(
                      'group relative py-2 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors',
                      isActive(link) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {link.name}
                    <span className={cn('absolute -bottom-0.5 left-0 h-px bg-primary transition-all duration-300', isActive(link) ? 'w-full' : 'w-0 group-hover:w-full')} />
                  </a>
                ),
              )}
            </nav>

            <div className="hidden items-center gap-7 lg:flex">
              {user ? (
                <button
                  onClick={logout}
                  className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-soft-green"
                  title={user.email}
                >
                  Log out ({user.name.split(' ')[0]})
                </button>
              ) : (
                <a href="/login" onClick={goLogin} className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-soft-green">
                  Log in
                </a>
              )}
              <a href="/#contact" onClick={handleQuoteClick} className="btn-primary btn-sm">
                Let's Talk
                <ArrowUpRight size={15} />
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="relative z-10 -mr-2 p-2 text-foreground transition-colors hover:text-soft-green lg:hidden"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border bg-background lg:hidden"
            >
              <nav
                aria-label="Mobile"
                className="container-site flex max-h-[calc(100dvh-5rem-var(--announcement-h,0px))] flex-col overflow-y-auto pb-10 pt-3"
              >
                {navLinks.map((link, i) => (
                  <div key={link.name} className="border-b border-border/70">
                    <div className="flex items-center justify-between">
                      <a
                        href={link.isPage ? link.path : `/#${link.hash}`}
                        onClick={(e) => handleNavClick(e, link.hash, link.isPage, link.path)}
                        className="flex flex-1 items-baseline gap-4 py-4 font-editorial text-[28px] leading-none text-foreground"
                      >
                        <span className="font-sans text-[10px] tracking-[0.2em] text-primary">0{i + 1}</span>
                        {link.name}
                      </a>
                      {link.dropdown && (
                        <button
                          type="button"
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle services list"
                          onClick={() => setMobileServicesOpen((o) => !o)}
                          className="p-3 text-subtle"
                        >
                          <ChevronDown size={18} className={cn('transition-transform', mobileServicesOpen && 'rotate-180')} />
                        </button>
                      )}
                    </div>
                    {link.dropdown && mobileServicesOpen && (
                      <ul className="grid gap-x-5 gap-y-1 pb-5 sm:grid-cols-2">
                        {serviceLinks.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/services/${s.slug}`}
                              onClick={closeMenus}
                              className="block border-l border-border py-2 pl-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-soft-green"
                            >
                              {s.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                {user ? (
                  <button
                    onClick={() => {
                      logout();
                      closeMenus();
                    }}
                    className="py-5 text-left text-sm text-muted-foreground hover:text-soft-green"
                  >
                    Log out ({user.name.split(' ')[0]})
                  </button>
                ) : (
                  <a href="/login" onClick={goLogin} className="py-5 text-sm text-muted-foreground hover:text-soft-green">
                    Log in
                  </a>
                )}
                <a href="/#contact" onClick={handleQuoteClick} className="btn-primary mt-1 w-full">
                  Let's Talk
                  <ArrowUpRight size={16} />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;
