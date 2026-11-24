// Scrolls to a section and keeps it aligned while content above it is still loading
// (async sections, images, fonts change page height after the first scroll).

const HEADER_OFFSET = 80; // fixed header height (h-20)
const SETTLE_MS = 2500;

let cancelActive: (() => void) | null = null;

const targetTop = (el: HTMLElement) => {
  const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--announcement-h')) || 0;
  return el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET - bar;
};

export function scrollToHash(hash: string, smooth = true): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return false;

  cancelActive?.();

  let el = document.getElementById(id);
  let done = false;
  let lastTop = NaN;
  const jump = (behavior: ScrollBehavior) => {
    el = document.getElementById(id) ?? el;
    if (!el) return;
    lastTop = Math.max(0, targetTop(el));
    window.scrollTo({ top: lastTop, behavior });
  };

  if (el) jump(smooth ? 'smooth' : 'instant' as ScrollBehavior);

  // Re-aim only when the target's document position moves (layout shift),
  // so an in-progress smooth scroll isn't interrupted otherwise
  let raf = 0;
  const realign = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      if (!el) el = document.getElementById(id);
      if (!el) return;
      const top = Math.max(0, targetTop(el));
      if (Number.isNaN(lastTop) || Math.abs(top - lastTop) > 2) jump(smooth ? 'smooth' : 'instant' as ScrollBehavior);
    });
  };
  const ro = new ResizeObserver(realign);
  ro.observe(document.body);
  const mo = new MutationObserver(realign);
  mo.observe(document.body, { childList: true, subtree: true });

  const stop = () => {
    if (done) return;
    done = true;
    ro.disconnect();
    mo.disconnect();
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((e) => window.removeEventListener(e, stop));
    if (cancelActive === stop) cancelActive = null;
  };
  const timer = setTimeout(stop, SETTLE_MS);
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((e) =>
    window.addEventListener(e, stop, { passive: true, once: true })
  );
  cancelActive = stop;

  return !!el;
}
