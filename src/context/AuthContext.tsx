import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { accountApi, type ApiUser, type OtpPending, type RegisterPayload } from '@/lib/api';

const TOKEN_KEY = 'pixoxiq_user_token';

const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

const writeToken = (token: string | null) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
};

interface AuthContextValue {
  user: ApiUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<ApiUser>;
  // Step 1: sends the OTP email. Step 2: verifyRegistration creates the account and signs in.
  register: (data: RegisterPayload) => Promise<OtpPending>;
  verifyRegistration: (email: string, otp: string) => Promise<ApiUser>;
  resendRegistrationOtp: (email: string) => Promise<OtpPending>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(readToken);
  const [user, setUser] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(readToken()));

  // Restore the session on load
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    accountApi
      .me(token)
      .then((u) => !cancelled && setUser(u))
      .catch(() => {
        if (cancelled) return;
        writeToken(null);
        setToken(null);
        setUser(null);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [token]);

  const applySession = (data: { token: string; user: ApiUser }) => {
    writeToken(data.token);
    setUser(data.user);
    setToken(data.token);
    return data.user;
  };

  const login = useCallback(async (email: string, password: string) => applySession(await accountApi.login(email, password)), []);
  const register = useCallback((data: RegisterPayload) => accountApi.register(data), []);
  const verifyRegistration = useCallback(
    async (email: string, otp: string) => applySession(await accountApi.verifyRegistration(email, otp)),
    []
  );
  const resendRegistrationOtp = useCallback((email: string) => accountApi.resendRegistrationOtp(email), []);
  const logout = useCallback(() => {
    writeToken(null);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, verifyRegistration, resendRegistrationOtp, logout }}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

/**
 * Gate for CTA buttons ("Get Quote", "Start Your Project", "Apply Now").
 * Returns `true` when the visitor is logged in. Otherwise it cancels the click and sends
 * them to /login, remembering `redirectTo` so they return there after signing up.
 */
export const useAuthGate = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (e?: { preventDefault: () => void; stopPropagation?: () => void }, redirectTo?: string) => {
      // A stored token counts while the profile is still loading
      if (user || token) return true;
      e?.preventDefault();
      e?.stopPropagation?.();
      navigate('/login', {
        state: { redirectTo: redirectTo || `${location.pathname}${location.hash}` },
      });
      return false;
    },
    [user, token, navigate, location.pathname, location.hash]
  );
};
