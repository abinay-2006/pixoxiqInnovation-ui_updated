import type { ApiAnnouncement } from '@/lib/api';

// Only allow link schemes that cannot run script (the API validates this too)
export const safeHref = (url?: string) => {
  const value = (url || '').trim();
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value) ? value : null;
};

export const isExternal = (href: string) =>
  /^https?:\/\//i.test(href) && !href.startsWith(window.location.origin);

export const CATEGORY_LABELS: Record<ApiAnnouncement['category'], string> = {
  news: 'News',
  product: 'Product Launch',
  event: 'Event',
  offer: 'Offer',
  update: 'Company Update',
  careers: 'Careers',
};

export const formatAnnouncementDate = (value: string) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};
