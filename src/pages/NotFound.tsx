import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="relative flex min-h-[72vh] items-center overflow-hidden pt-32">
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
        <div className="absolute right-[-12rem] top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" aria-hidden="true" />
        <div className="container-site relative z-10">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow animate-fade-up">Lost in the build?</p>
              <h1 className="mt-8 font-editorial text-[clamp(6rem,18vw,14rem)] leading-[0.75] tracking-[-0.06em] text-foreground animate-fade-up-delay-1">
                404<span className="text-primary">.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-4">
              <div className="rule-green animate-line" />
              <h2 className="mt-8 font-editorial text-4xl leading-tight text-foreground animate-fade-up-delay-2">
                This page never made it off the drawing board.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground animate-fade-up-delay-3">
                The address <span className="break-all text-foreground/80">{pathname}</span> doesn’t exist. Head back to the work we’re proud of.
              </p>
              <div className="mt-9 flex flex-wrap gap-3 animate-fade-up-delay-3">
                <Link to="/" className="btn-primary">
                  <ArrowLeft className="h-4 w-4" /> Back to home
                </Link>
                <Link to="/#services" className="btn-secondary">
                  Explore services <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default NotFound;
