import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import AboutView from '@/components/about/AboutView';
import type { AboutContent } from '@/lib/about';

// Admin preview of the About section: the admin panel opens this page and sends its unsaved
// draft with postMessage. Nothing is fetched or stored; links are filtered by AboutView.
// Set VITE_ADMIN_URL to only accept drafts from the admin panel's origin.
const ADMIN_ORIGIN = (() => {
  try {
    return import.meta.env.VITE_ADMIN_URL ? new URL(import.meta.env.VITE_ADMIN_URL).origin : null;
  } catch {
    return null;
  }
})();

const isContent = (c: unknown): c is AboutContent =>
  !!c && typeof c === 'object' && 'sections' in c && 'hero' in c && 'pillars' in c && 'journey' in c;

const AboutPreview = () => {
  const [content, setContent] = useState<AboutContent | null>(null);

  useEffect(() => {
    document.title = 'About preview · PIXOXIQ';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);

    const onMessage = (e: MessageEvent) => {
      if (ADMIN_ORIGIN && e.origin !== ADMIN_ORIGIN) return;
      if (e.data?.type === 'pixoxiq:about-preview' && isContent(e.data.content)) setContent(e.data.content);
    };
    window.addEventListener('message', onMessage);
    // Tell the admin panel we are ready (carries no data)
    window.opener?.postMessage({ type: 'pixoxiq:about-preview-ready' }, '*');
    return () => {
      window.removeEventListener('message', onMessage);
      meta.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 flex items-center justify-center gap-2 bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        <Eye className="h-4 w-4" /> Draft preview: not visible to visitors. Updates live as you edit in the admin panel.
      </div>
      {content ? (
        <AboutView content={content} />
      ) : (
        <div className="flex min-h-[70vh] items-center justify-center px-6 text-center text-muted-foreground">
          Waiting for the draft from the admin panel… Open this preview from Admin → About Us → Preview.
        </div>
      )}
    </main>
  );
};

export default AboutPreview;
