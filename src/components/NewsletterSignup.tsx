import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Mail, AlertCircle } from 'lucide-react';
import { newsletterApi } from '@/lib/api';
import { useAnnouncements } from '@/hooks/use-site-content';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type State = { kind: 'idle' | 'loading' | 'success' | 'error'; message?: string };

// Email subscription block shown at the top of the footer (toggle + copy managed in the admin)
const NewsletterSignup = () => {
  const { data } = useAnnouncements();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [state, setState] = useState<State>({ kind: 'idle' });

  // Hidden only when the admin turned it off (still shown if the settings could not load)
  if (data && !data.settings.footerNewsletterEnabled) return null;

  const title = data?.settings.newsletterTitle || 'Stay in the loop';
  const text =
    data?.settings.newsletterText || 'Get product launches, manufacturing insights and company news in your inbox.';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value) || value.length > 254) {
      setState({ kind: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setState({ kind: 'loading' });
    try {
      const res = await newsletterApi.subscribe(value, 'footer', website);
      setState({ kind: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setState({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    }
  };

  const loading = state.kind === 'loading';

  return (
    <div className="relative mb-0 border-y border-border bg-surface py-12 md:py-16">
      <div className="rule-green absolute left-0 right-0 top-0" />
      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div>
          <span className="eyebrow">Newsletter</span>
          <h3 className="heading-editorial mt-5 text-[clamp(2rem,3.6vw,3.4rem)]">{title}</h3>
          <p className="lead mt-3 max-w-lg">{text}</p>
        </div>

        <div>
          <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              maxLength={254}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state.kind === 'error') setState({ kind: 'idle' });
              }}
              aria-invalid={state.kind === 'error'}
              aria-describedby="newsletter-status"
              disabled={loading}
              className="field-input h-12 flex-1 py-0 disabled:opacity-60"
            />
            {/* Honeypot: hidden from people, often filled by bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
              aria-hidden="true"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-primary whitespace-nowrap"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
              {loading ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>

          <div id="newsletter-status" aria-live="polite" className="min-h-[24px] mt-3">
            {state.kind === 'success' && (
              <p className="flex items-start gap-2 text-sm text-primary">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" /> {state.message}
              </p>
            )}
            {state.kind === 'error' && (
              <p className="flex items-start gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /> {state.message}
              </p>
            )}
            {(state.kind === 'idle' || state.kind === 'loading') && (
              <p className="text-xs text-muted-foreground">No spam. Unsubscribe anytime with one click.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterSignup;
