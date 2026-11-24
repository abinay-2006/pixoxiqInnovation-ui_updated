// Client for the Pixoxiq admin backend (admin-panel/backend).
// Set VITE_API_URL in .env, e.g. VITE_API_URL=https://api.pixoxiq.com/api

export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

export interface ApiVacancy {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  mode: string;
  experience: string;
  salary?: string;
  description: string;
  requirements: string[];
  deadline?: string | null;
}

export interface ApiCertificate {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  issuer: string;
  icon: string;
  imageUrl: string | null;
  credentialUrl: string;
}

export interface ApiCertificateImage {
  id: string;
  certificate: string;
  title: string;
  imageUrl: string | null;
}

export interface ApiService {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  features: string[];
  icon: string;
}

export interface ApiVisitingCard {
  name: string;
  designation: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  locationUrl: string;
  whatsapp?: string;
  workingHours?: string;
  about?: string;
  documents?: { title: string; url: string }[];
  photoUrl?: string | null;
  qrUrl?: string;
  socials?: Partial<Record<'instagram' | 'facebook' | 'linkedin' | 'twitter' | 'youtube', string>>;
  personalSocials?: Partial<Record<string, string>>;
  department?: string;
  /** Set on an employee card (/visiting-card/:slug) */
  isEmployee?: boolean;
}

export interface ContactPayload {
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  message: string;
  /** Honeypot field, must stay empty */
  website?: string;
}

export interface ApplicationPayload {
  name: string;
  email: string;
  phone: string;
  linkedin?: string;
  /** PDF, DOCX or JPG/PNG/WEBP image, max 5 MB */
  resume?: File;
  position: string;
  experience?: string;
  message?: string;
  vacancyId?: string;
  /** Honeypot field, must stay empty */
  website?: string;
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  // FormData bodies set their own multipart Content-Type (with boundary)
  const isForm = init?.body instanceof FormData;
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { ...(isForm ? {} : { 'Content-Type': 'application/json' }), ...init?.headers },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.success === false) {
    throw new Error(body.message || `Request failed (${res.status})`);
  }
  return body.data as T;
};

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  city?: string;
  createdAt: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  city?: string;
  password: string;
}

type Session = { token: string; user: ApiUser };

// Returned by /account/register: the account is created only after the emailed OTP is verified
export type OtpPending = { email: string; expiresInSeconds: number; resendAfterSeconds: number };

export type ApplicationStatus = 'reviewing' | 'shortlisted' | 'interview' | 'hired' | 'rejected';

export interface ApiMyApplication {
  id: string;
  position: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
}

export const accountApi = {
  register: (data: RegisterPayload) =>
    request<OtpPending>('/account/register', { method: 'POST', body: JSON.stringify(data) }),
  verifyRegistration: (email: string, otp: string) =>
    request<Session>('/account/register/verify', { method: 'POST', body: JSON.stringify({ email, otp }) }),
  resendRegistrationOtp: (email: string) =>
    request<OtpPending>('/account/register/resend', { method: 'POST', body: JSON.stringify({ email }) }),
  login: (email: string, password: string) =>
    request<Session>('/account/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  me: (token: string) => request<ApiUser>('/account/me', { headers: { Authorization: `Bearer ${token}` } }),
  applications: (token: string) =>
    request<ApiMyApplication[]>('/account/applications', { headers: { Authorization: `Bearer ${token}` } }),
};

export interface ApiAnnouncement {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  category: 'news' | 'product' | 'event' | 'offer' | 'update' | 'careers';
  ctaLabel: string;
  ctaUrl: string;
  isPinned: boolean;
  date: string;
}

export interface ApiAnnouncementFeed {
  settings: {
    topBarEnabled: boolean;
    topBarDismissible: boolean;
    homepageEnabled: boolean;
    homepageTitle: string;
    homepageSubtitle: string;
    footerNewsletterEnabled: boolean;
    newsletterTitle: string;
    newsletterText: string;
  };
  topBar: ApiAnnouncement[];
  homepage: ApiAnnouncement[];
}

/** Like `request`, but also returns the server's message (shown to the visitor) */
const requestWithMessage = async <T>(path: string, body: unknown): Promise<{ data: T; message: string }> => {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || (res.status === 429 ? 'Too many requests, please try again later' : `Request failed (${res.status})`));
  }
  return { data: json.data as T, message: json.message as string };
};

export const newsletterApi = {
  /** `website` is a honeypot and must stay empty */
  subscribe: (email: string, source = 'footer', website = '') =>
    requestWithMessage<{ status: 'pending' | 'subscribed' }>('/public/newsletter/subscribe', { email, source, website }),
  verify: (token: string) => requestWithMessage<undefined>('/public/newsletter/verify', { token }),
  unsubscribe: (id: string, token: string) =>
    requestWithMessage<{ email: string }>('/public/newsletter/unsubscribe', { id, token }),
};

import type { AboutContent } from './about';

export const publicApi = {
  about: () => request<AboutContent>('/public/about'),
  announcements: () => request<ApiAnnouncementFeed>('/public/announcements'),
  vacancies: () => request<ApiVacancy[]>('/public/vacancies'),
  certificates: () => request<ApiCertificate[]>('/public/certificates'),
  certificateImages: () => request<ApiCertificateImage[]>('/public/certificate-images'),
  services: () => request<ApiService[]>('/public/services'),
  service: (slug: string) => request<ApiService>(`/public/services/${encodeURIComponent(slug)}`),
  visitingCard: () => request<ApiVisitingCard>('/public/visiting-card'),
  employeeCard: (slug: string) => request<ApiVisitingCard>(`/public/visiting-card/${encodeURIComponent(slug)}`),
  submitContact: (data: ContactPayload) =>
    request<{ id: string }>('/public/contact', { method: 'POST', body: JSON.stringify(data) }),
  /** Pass the visitor's token so the application shows up under their account */
  submitApplication: ({ resume, ...fields }: ApplicationPayload, token?: string | null) => {
    const body = new FormData();
    Object.entries(fields).forEach(([key, value]) => {
      if (value !== undefined) body.append(key, value);
    });
    if (resume) body.append('resume', resume);
    return request<{ id: string }>('/public/applications', {
      method: 'POST',
      body,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
  },
};
