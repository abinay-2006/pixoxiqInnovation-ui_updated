import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2, MailX, XCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { newsletterApi } from '@/lib/api';

type Status = 'confirm' | 'loading' | 'success' | 'error';

// /newsletter/verify?token=…  and  /newsletter/unsubscribe?id=…&token=…
const NewsletterPage = () => {
  const { action } = useParams();
  const [params] = useSearchParams();
  const isVerify = action === 'verify';
  const token = params.get('token') || '';
  const id = params.get('id') || '';

  // Unsubscribing waits for a click, so link scanners in mail systems can't unsubscribe people
  const [status, setStatus] = useState<Status>(isVerify ? 'loading' : 'confirm');
  const [message, setMessage] = useState('');
  const ran = useRef(false);

  const run = async () => {
    setStatus('loading');
    try {
      const res = isVerify ? await newsletterApi.verify(token) : await newsletterApi.unsubscribe(id, token);
      setMessage(res.message);
      setStatus('success');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  useEffect(() => {
    if (!isVerify || ran.current) return;
    ran.current = true;
    if (!token) {
      setMessage('This confirmation link is incomplete.');
      setStatus('error');
      return;
    }
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVerify, token]);

  const validAction = action === 'verify' || action === 'unsubscribe';

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="px-6 pb-28 pt-40">
        <div className="pointer-events-none fixed inset-0 grid-bg opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-xl border border-border bg-surface p-8 text-center md:p-14">
          {!validAction ? (
            <>
              <XCircle className="mx-auto h-12 w-12 text-destructive" />
              <h1 className="mt-4 heading-editorial text-3xl">Page not found</h1>
            </>
          ) : status === 'loading' ? (
            <>
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <h1 className="mt-4 heading-editorial text-3xl">{isVerify ? 'Confirming your subscription…' : 'Updating your preferences…'}</h1>
            </>
          ) : status === 'confirm' ? (
            <>
              <MailX className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 heading-editorial text-3xl">Unsubscribe from the newsletter?</h1>
              <p className="mt-3 text-muted-foreground">You will no longer receive PIXOXIQ newsletter emails.</p>
              <button
                type="button"
                onClick={run}
                disabled={!id || !token}
                className="btn-primary mt-8"
              >
                Yes, unsubscribe me
              </button>
              {(!id || !token) && <p className="mt-3 text-sm text-destructive">This unsubscribe link is incomplete.</p>}
            </>
          ) : status === 'success' ? (
            <>
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h1 className="mt-4 heading-editorial text-3xl">{isVerify ? "You're subscribed!" : 'Unsubscribed'}</h1>
              <p className="mt-3 text-muted-foreground">{message}</p>
            </>
          ) : (
            <>
              <XCircle className="mx-auto h-12 w-12 text-destructive" />
              <h1 className="mt-4 heading-editorial text-3xl">Something went wrong</h1>
              <p className="mt-3 text-muted-foreground">{message}</p>
            </>
          )}
          <Link to="/" className="link-arrow mt-10">
            Back to homepage
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export default NewsletterPage;
