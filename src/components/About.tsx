import AboutView from '@/components/about/AboutView';
import { useAbout } from '@/hooks/use-site-content';
import { FALLBACK_ABOUT, type AboutContent } from '@/lib/about';

// Merges API data over the fallback so a missing field never breaks the layout
const withFallback = (data?: Partial<AboutContent>): AboutContent => {
  if (!data) return FALLBACK_ABOUT;
  const merged = { ...FALLBACK_ABOUT } as AboutContent;
  (Object.keys(FALLBACK_ABOUT) as (keyof AboutContent)[]).forEach((key) => {
    const value = data[key];
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      (merged as unknown as Record<string, unknown>)[key] = { ...(FALLBACK_ABOUT[key] as object), ...value };
    }
  });
  return merged;
};

// Keeps the #about anchor in place (header links scroll to it) while the content loads
const AboutSkeleton = () => (
  <section id="about" className="section" aria-busy="true" aria-label="About PIXOXIQ">
    <div className="container-site grid lg:grid-cols-12 gap-12 items-center animate-pulse">
      <div className="lg:col-span-7 space-y-6">
        <div className="h-4 w-32 rounded bg-secondary" />
        <div className="h-14 w-4/5 rounded-lg bg-secondary" />
        <div className="h-14 w-3/5 rounded-lg bg-secondary" />
        <div className="h-24 w-full rounded-lg bg-secondary/70" />
      </div>
      <div className="lg:col-span-5 aspect-[16/9] sm:aspect-[4/3] lg:aspect-[4/5] rounded-[1.75rem] bg-secondary/70" />
    </div>
  </section>
);

const About = () => {
  const { data, isPending, isError } = useAbout();

  if (isPending) return <AboutSkeleton />;
  // API unavailable: show the built-in content
  return <AboutView content={isError ? FALLBACK_ABOUT : withFallback(data)} />;
};

export default About;
