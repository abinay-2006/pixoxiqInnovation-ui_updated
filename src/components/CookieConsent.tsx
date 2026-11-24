import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Cookie, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/context/AuthContext';
import {
  getStoredConsent,
  onOpenCookieSettings,
  saveConsent,
  type ConsentDecision,
  type CookiePreferences,
} from '@/lib/cookieConsent';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const CATEGORIES: { key: keyof CookiePreferences | 'necessary'; title: string; text: string }[] = [
  { key: 'necessary', title: 'Strictly necessary', text: 'Needed for the site to work, such as security and remembering this choice. Always on.' },
  { key: 'functional', title: 'Functional', text: 'Remember preferences like your chat history and form details.' },
  { key: 'analytics', title: 'Analytics', text: 'Help us understand how visitors use the site so we can improve it.' },
  { key: 'marketing', title: 'Marketing', text: 'Used to show relevant content and measure our campaigns.' },
];

type View = 'banner' | 'settings' | 'details';

const inputClass = 'field-input text-sm';
const primaryBtn = 'btn btn-primary btn-sm w-full sm:w-auto';
const secondaryBtn = 'btn btn-secondary btn-sm w-full sm:w-auto';

// Cookie consent banner + preferences panel + optional "stay in touch" details step
const CookieConsent = () => {
  const { user, token } = useAuth();
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>('banner');
  const [prefs, setPrefs] = useState<CookiePreferences>({ functional: false, analytics: false, marketing: false });
  const [decision, setDecision] = useState<ConsentDecision>('custom');
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', marketingOptIn: false, website: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) setPrefs(stored.preferences);
    // Small delay so the banner doesn't fight the page's first paint
    const t = stored ? undefined : window.setTimeout(() => setOpen(true), 800);
    const off = onOpenCookieSettings(() => {
      const current = getStoredConsent();
      if (current) setPrefs(current.preferences);
      setView('settings');
      setOpen(true);
    });
    return () => {
      if (t) window.clearTimeout(t);
      off();
    };
  }, []);

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, name: f.name || user.name || '', email: f.email || user.email || '' }));
  }, [user]);

  if (!open) return null;

  // Records the cookie choice; then offers the optional details step
  const choose = (d: ConsentDecision, p: CookiePreferences) => {
    setDecision(d);
    setPrefs(p);
    saveConsent(d, p, {}, token).catch(() => {
      /* choice is already stored locally; server copy is best effort */
    });
    setView('details');
  };

  const submitDetails = async (e: FormEvent) => {
    e.preventDefault();
    const email = form.email.trim();
    if (!email) return setError('Enter your email, or choose "No thanks".');
    if (!EMAIL_RE.test(email)) return setError('Please enter a valid email address.');
    if (form.phone && !/^[+\d\s()-]{6,20}$/.test(form.phone.trim())) return setError('Please enter a valid phone number.');
    setError('');
    setSaving(true);
    try {
      await saveConsent(decision, prefs, { ...form, email, phone: form.phone.trim() }, token);
      toast.success('Thanks! Your details are saved.');
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const all = { functional: true, analytics: true, marketing: true };
  const none = { functional: false, analytics: false, marketing: false };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-lg overflow-hidden border border-border bg-card/95 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-300 sm:left-6 sm:right-auto sm:mx-0 sm:w-[28rem]"
    >
      <div className="max-h-[80vh] overflow-y-auto p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {view !== 'banner' && view === 'settings' && getStoredConsent() === null && (
              <button onClick={() => setView('banner')} aria-label="Back" className="text-muted-foreground hover:text-foreground">
                <ArrowLeft size={18} />
              </button>
            )}
            <div className="flex h-9 w-9 items-center justify-center border border-primary/30 bg-primary/10">
              <Cookie className="h-5 w-5 text-primary" />
            </div>
            <h2 id="cookie-title" className="font-display text-lg font-bold text-foreground">
              {view === 'details' ? 'Stay in touch?' : view === 'settings' ? 'Cookie preferences' : 'We value your privacy'}
            </h2>
          </div>
          {view !== 'banner' && (
            <button onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-foreground">
              <X size={18} />
            </button>
          )}
        </div>

        {view === 'banner' && (
          <>
            <p className="text-sm text-muted-foreground">
              We use cookies to run this site, understand how it is used and improve your experience. You can accept all,
              reject optional cookies, or choose what to allow.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <button className={secondaryBtn} onClick={() => choose('rejected', none)}>Reject all</button>
              <button className={secondaryBtn} onClick={() => setView('settings')}>Customise</button>
              <button className={primaryBtn} onClick={() => choose('accepted', all)}>Accept all</button>
            </div>
          </>
        )}

        {view === 'settings' && (
          <>
            <ul className="space-y-3">
              {CATEGORIES.map((c) => {
                const fixed = c.key === 'necessary';
                const checked = fixed ? true : prefs[c.key as keyof CookiePreferences];
                return (
                  <li key={c.key} className="flex items-start justify-between gap-4 border border-border p-3">
                    <div>
                      <label htmlFor={`ck-${c.key}`} className="text-sm font-semibold text-foreground">{c.title}</label>
                      <p className="mt-0.5 text-xs text-muted-foreground">{c.text}</p>
                    </div>
                    <Switch
                      id={`ck-${c.key}`}
                      checked={checked}
                      disabled={fixed}
                      onCheckedChange={(v) => !fixed && setPrefs((p) => ({ ...p, [c.key]: v }))}
                    />
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button className={secondaryBtn} onClick={() => choose('rejected', none)}>Reject all</button>
              <button className={primaryBtn} onClick={() => choose('custom', prefs)}>Save preferences</button>
            </div>
          </>
        )}

        {view === 'details' && (
          <form onSubmit={submitDetails} noValidate className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Your cookie choice is saved. Share your details if you'd like us to reach out. This is optional.
            </p>
            {/* Honeypot: hidden from people, filled by bots */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />
            <input className={inputClass} placeholder="Email *" type="email" autoComplete="email" maxLength={254}
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input className={inputClass} placeholder="Name" autoComplete="name" maxLength={100}
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className={inputClass} placeholder="Phone" type="tel" autoComplete="tel" maxLength={20}
                value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <input className={inputClass} placeholder="Company" autoComplete="organization" maxLength={120}
              value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <Checkbox
                checked={form.marketingOptIn}
                onCheckedChange={(v) => setForm({ ...form, marketingOptIn: v === true })}
                className="mt-0.5"
              />
              Send me product updates and company news. I can unsubscribe at any time.
            </label>
            {error && <p className="text-xs text-destructive" role="alert">{error}</p>}
            <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
              <button type="button" className={secondaryBtn} onClick={() => setOpen(false)} disabled={saving}>No thanks</button>
              <button type="submit" className={primaryBtn} disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />} Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
