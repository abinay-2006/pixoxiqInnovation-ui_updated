import { ArrowUpRight, CalendarDays, Megaphone, Pin } from 'lucide-react';
import { useAnnouncements } from '@/hooks/use-site-content';
import type { ApiAnnouncement } from '@/lib/api';
import { CATEGORY_LABELS, formatAnnouncementDate, isExternal, safeHref } from '@/lib/announcements';
import { safeImageUrl, onImgError } from '@/lib/media';

const AnnouncementCard = ({ item, featured }: { item: ApiAnnouncement; featured?: boolean }) => {
  const href = safeHref(item.ctaUrl);
  const external = href ? isExternal(href) : false;
  const image = safeImageUrl(item.imageUrl);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden border border-border bg-card/60 transition-colors duration-500 hover:border-primary/50 ${
        featured ? 'md:col-span-2 md:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-elevated ${
          featured ? 'aspect-[16/9] md:aspect-auto md:w-1/2 md:min-h-[300px]' : 'aspect-[16/9]'
        }`}
      >
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            onError={onImgError}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid-bg absolute inset-0 opacity-60" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="border border-primary/30 bg-background/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
            {CATEGORY_LABELS[item.category] || 'News'}
          </span>
          {item.isPinned && (
            <span className="inline-flex items-center gap-1 bg-primary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
              <Pin className="h-3 w-3" /> Featured
            </span>
          )}
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'md:p-8 md:justify-center' : ''}`}>
        <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-subtle">
          <CalendarDays className="h-3.5 w-3.5" />
          <time dateTime={item.date}>{formatAnnouncementDate(item.date)}</time>
        </p>
        <h3
          className={`mt-3 font-editorial leading-tight text-foreground transition-colors group-hover:text-soft-green ${
            featured ? 'text-3xl md:text-4xl' : 'text-2xl'
          }`}
        >
          {item.title}
        </h3>
        {item.description && (
          <p className={`mt-3 text-sm leading-relaxed text-muted-foreground whitespace-pre-line ${featured ? 'line-clamp-6' : 'line-clamp-4'}`}>
            {item.description}
          </p>
        )}
        {href && (
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="mt-auto pt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:gap-2.5 transition-all"
          >
            {item.ctaLabel || 'Learn more'}
            <ArrowUpRight className="h-4 w-4" />
            {/* Whole card is clickable */}
            <span className="absolute inset-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

const SkeletonCard = () => (
  <div className="overflow-hidden border border-border bg-card/60">
    <div className="aspect-[16/9] animate-pulse bg-secondary" />
    <div className="space-y-3 p-6">
      <div className="h-3 w-24 animate-pulse bg-secondary" />
      <div className="h-5 w-3/4 animate-pulse bg-secondary" />
      <div className="h-3 w-full animate-pulse bg-secondary" />
    </div>
  </div>
);

// Homepage announcements section. Hidden when disabled in the admin or when there is nothing to show.
const Announcements = () => {
  const { data, isLoading } = useAnnouncements();

  if (!isLoading && (!data?.settings.homepageEnabled || !data.homepage.length)) return null;

  const items = data?.homepage ?? [];
  // A lone card or the first of an odd-sized list (3, 5…) gets the wide "featured" layout
  const featureFirst = items.length === 1 || items.length % 2 === 1;

  return (
    <section id="announcements" className="section relative overflow-hidden" aria-labelledby="announcements-title">

      <div className="container-site relative">
        <div className="mb-12 flex items-center gap-4 border-t border-border pt-4 md:mb-14" aria-hidden="true">
          <Megaphone className="h-3.5 w-3.5 text-primary" />
          <span className="kicker">Signals from PIXOXIQ</span>
          <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
          <span className="h-1.5 w-1.5 rotate-45 border border-primary" />
        </div>
        <div className="mb-12 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 id="announcements-title" className="heading-editorial max-w-2xl">
            {isLoading ? 'Latest Announcements' : data?.settings.homepageTitle}
          </h2>
          {data?.settings.homepageSubtitle && (
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">{data.settings.homepageSubtitle}</p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
            : items.map((item, i) => <AnnouncementCard key={item.id} item={item} featured={featureFirst && i === 0} />)}
        </div>
      </div>
    </section>
  );
};

export default Announcements;
