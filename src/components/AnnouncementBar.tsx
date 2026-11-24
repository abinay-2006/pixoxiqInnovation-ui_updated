import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Megaphone, X } from 'lucide-react';
import { useAnnouncements } from '@/hooks/use-site-content';
import { safeHref, isExternal } from '@/lib/announcements';

const DISMISS_KEY = 'pixoxiq_announcement_dismissed';
const ROTATE_MS = 6000;

const readDismissed = () => {
  try {
    return localStorage.getItem(DISMISS_KEY);
  } catch {
    return null;
  }
};

const setOffset = (px: number) => document.documentElement.style.setProperty('--announcement-h', `${px}px`);

// Slim bar above the fixed site header. Managed from Admin → Announcements & Newsletter.
const AnnouncementBar = () => {
  const { data } = useAnnouncements();
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dismissed, setDismissed] = useState<string | null>(readDismissed);

  const items = data?.settings.topBarEnabled ? data.topBar : [];
  // A new set of announcements shows the bar again after it was closed
  const signature = items.map((a) => a.id).join(',');
  const visible = items.length > 0 && !(data?.settings.topBarDismissible && dismissed === signature);

  // Keep the page and header offset in sync with the bar's real height (it wraps on mobile)
  useLayoutEffect(() => {
    if (!visible || !ref.current) {
      setOffset(0);
      return undefined;
    }
    const el = ref.current;
    const update = () => setOffset(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      setOffset(0);
    };
  }, [visible]);

  useEffect(() => {
    if (index >= items.length) setIndex(0);
  }, [items.length, index]);

  useEffect(() => {
    if (!visible || paused || items.length < 2) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), ROTATE_MS);
    return () => clearInterval(t);
  }, [visible, paused, items.length]);

  if (!visible) return null;

  const current = items[Math.min(index, items.length - 1)];
  const href = safeHref(current.ctaUrl);
  const external = href ? isExternal(href) : false;
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, signature);
    } catch {
      /* private mode: hide for this visit only */
    }
    setDismissed(signature);
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Announcements"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="fixed top-0 inset-x-0 z-[60] bg-gradient-to-r from-primary/95 via-primary to-primary/95 text-primary-foreground shadow-[0_2px_20px_hsl(var(--primary)/0.35)]"
    >
      <div className="container mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 sm:gap-3 min-h-[40px]">
        {items.length > 1 && (
          <button
            type="button"
            onClick={() => go(-1)}
            className="hidden sm:inline-flex p-1 rounded-md hover:bg-black/10 transition-colors"
            aria-label="Previous announcement"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div className="flex-1 min-w-0 flex items-center justify-center gap-2 sm:gap-3 text-center" aria-live="polite">
          <Megaphone className="hidden sm:block h-4 w-4 shrink-0" aria-hidden="true" />
          <p key={current.id} className="text-xs sm:text-sm font-medium leading-snug animate-in fade-in slide-in-from-bottom-1 duration-500">
            {current.title}
          </p>
          {href && (
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-black/85 text-primary px-3 py-1 text-[11px] sm:text-xs font-semibold hover:bg-black transition-colors"
            >
              {current.ctaLabel || 'Learn more'}
              <ArrowRight className="h-3 w-3" />
            </a>
          )}
        </div>

        {items.length > 1 && (
          <>
            <span className="hidden md:inline text-[11px] font-semibold opacity-70 tabular-nums">
              {index + 1}/{items.length}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              className="hidden sm:inline-flex p-1 rounded-md hover:bg-black/10 transition-colors"
              aria-label="Next announcement"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {data?.settings.topBarDismissible && (
          <button
            type="button"
            onClick={dismiss}
            className="p-1 rounded-md hover:bg-black/10 transition-colors shrink-0"
            aria-label="Close announcements"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default AnnouncementBar;
