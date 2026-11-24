import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/hooks/use-toast';

type Mode = 'login' | 'register';

// Only same-site paths, never "//evil.com"
const safeRedirect = (value: unknown) =>
  typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/';

const inputClass =
  'field-input';

const Field = ({ label, required, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) => (
  <label className="block">
    <span className="block text-sm font-medium mb-2">
      {label} {required && <span className="text-primary">*</span>}
    </span>
    <input className={inputClass} required={required} {...props} />
  </label>
);

const AuthPage = ({ mode }: { mode: Mode }) => {
  const { user, login, register, verifyRegistration, resendRegistrationOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = safeRedirect((location.state as { redirectTo?: string } | null)?.redirectTo);

  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', city: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const isRegister = mode === 'register';
  // Set once the OTP email is sent: the form switches to the code-entry step
  const [otpEmail, setOtpEmail] = useState<string | null>(null);
  const [otp, setOtp] = useState('');
  const [resendIn, setResendIn] = useState(0);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  // Already signed in: go straight on
  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [user, navigate, redirectTo]);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isRegister && form.password !== form.confirm) {
      toast({ title: 'Passwords do not match', variant: 'destructive' });
      return;
    }
    setSubmitting(true);
    try {
      if (isRegister) {
        const pending = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim() || undefined,
          city: form.city.trim() || undefined,
          password: form.password,
        });
        setOtpEmail(pending.email);
        setOtp('');
        setResendIn(pending.resendAfterSeconds);
        toast({ title: 'Verification code sent', description: `Check ${pending.email} (and your spam folder).` });
      } else {
        const u = await login(form.email.trim(), form.password);
        toast({ title: `Welcome back, ${u.name}!` });
      }
      // Navigation happens in the effect once `user` is set
    } catch (err) {
      toast({ title: err instanceof Error ? err.message : 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const onVerify = async (e: FormEvent) => {
    e.preventDefault();
    if (!otpEmail) return;
    setSubmitting(true);
    try {
      const u = await verifyRegistration(otpEmail, otp.trim());
      toast({ title: `Welcome, ${u.name}!` });
    } catch (err) {
      toast({ title: err instanceof Error ? err.message : 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const onResend = async () => {
    if (!otpEmail || resendIn > 0) return;
    setSubmitting(true);
    try {
      const pending = await resendRegistrationOtp(otpEmail);
      setResendIn(pending.resendAfterSeconds);
      setOtp('');
      toast({ title: 'A new code was sent', description: `Check ${pending.email}.` });
    } catch (err) {
      toast({ title: err instanceof Error ? err.message : 'Something went wrong', variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  const passwordToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((s) => !s)}
      className="absolute right-3 bottom-3 text-muted-foreground hover:text-foreground"
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} aria-hidden="true" />
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
        <div className="container-site relative z-10">
          <div className="relative max-w-lg mx-auto border border-border bg-card/60 p-8 md:p-10">
            <div className="rule-green absolute left-0 right-0 top-0" aria-hidden="true" />
            <span className="eyebrow mb-4">Account access</span>
            <h1 className="heading-editorial text-4xl md:text-5xl mb-3">
              {isRegister ? (
                <>Create your <span className="italic text-soft-green">account</span></>
              ) : (
                <>Welcome <span className="italic text-soft-green">back</span></>
              )}
            </h1>
            <p className="text-muted-foreground mb-8">
              {isRegister
                ? 'Register to request a quote, start a project or apply for a role.'
                : 'Log in to continue to Pixoxiq Innovations.'}
            </p>

            {otpEmail ? (
              <form onSubmit={onVerify} className="space-y-5">
                <p className="text-sm text-muted-foreground">
                  We sent a 6-digit code to <span className="text-foreground font-medium">{otpEmail}</span>. It expires in 10 minutes.
                </p>
                <Field
                  label="Verification code"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="123456"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="\d{6}"
                  title="6-digit code"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={submitting || otp.length !== 6}
                  className="btn-primary w-full"
                >
                  {submitting && <Loader2 size={18} className="animate-spin" />}
                  Verify and create account
                </button>
                <div className="flex items-center justify-between text-sm">
                  <button type="button" onClick={() => setOtpEmail(null)} className="text-muted-foreground hover:text-foreground">
                    Change details
                  </button>
                  <button
                    type="button"
                    onClick={onResend}
                    disabled={submitting || resendIn > 0}
                    className="text-primary font-medium hover:underline disabled:opacity-60 disabled:no-underline"
                  >
                    {resendIn > 0 ? `Resend code in ${resendIn}s` : 'Resend code'}
                  </button>
                </div>
              </form>
            ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              {isRegister && <Field label="Full name" required value={form.name} onChange={set('name')} placeholder="John Doe" maxLength={100} autoComplete="name" />}
              <Field label="Email" type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email" />
              {isRegister && (
                <>
                  <Field label="Phone / WhatsApp" type="tel" required value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" pattern="\+?[0-9\s\-]{7,20}" title="7-20 digits, optional +" autoComplete="tel" />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Company" value={form.company} onChange={set('company')} placeholder="Your company (optional)" maxLength={120} autoComplete="organization" />
                    <Field label="City" value={form.city} onChange={set('city')} placeholder="Your city (optional)" maxLength={80} autoComplete="address-level2" />
                  </div>
                </>
              )}
              <div className="relative">
                <Field
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={isRegister ? 8 : undefined}
                  value={form.password}
                  onChange={set('password')}
                  placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                />
                {passwordToggle}
              </div>
              {isRegister && (
                <Field label="Confirm password" type={showPassword ? 'text' : 'password'} required minLength={8} value={form.confirm} onChange={set('confirm')} placeholder="Re-enter your password" autoComplete="new-password" />
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full"
              >
                {submitting && <Loader2 size={18} className="animate-spin" />}
                {isRegister ? 'Create account' : 'Log in'}
              </button>
            </form>
            )}

            <p className="text-sm text-muted-foreground text-center mt-6">
              {isRegister ? 'Already have an account? ' : "Don't have an account? "}
              <Link to={isRegister ? '/login' : '/register'} state={{ redirectTo }} className="text-primary font-medium hover:underline">
                {isRegister ? 'Log in' : 'Register'}
              </Link>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
};

export const LoginPage = () => <AuthPage mode="login" />;
export const RegisterPage = () => <AuthPage mode="register" />;
