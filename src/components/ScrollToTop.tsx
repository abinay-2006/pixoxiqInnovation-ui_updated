import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToHash } from '@/lib/scrollToHash';

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const navigate = useNavigate();

  // Browser must not restore old scroll positions over our hash scrolling
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  // Route/hash change: go to section, or top
  useEffect(() => {
    if (hash) scrollToHash(hash);
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  // Plain in-page anchors (<a href="#contact">, <a href="/#faq">) go through the same logic
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!a || a.target === '_blank' || a.origin !== window.location.origin || !a.hash) return;
      e.preventDefault();
      if (a.pathname === window.location.pathname && a.hash === window.location.hash) {
        scrollToHash(a.hash); // same URL: router won't fire, scroll directly
      } else {
        navigate(`${a.pathname}${a.hash}`);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return null;
};

export default ScrollToTop;
