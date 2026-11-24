import { useQuery } from '@tanstack/react-query';
import { publicApi } from '@/lib/api';

// Content managed from the admin panel. Each component passes its built-in list as a
// fallback, so the site still renders if the backend is unreachable.
const options = { staleTime: 5 * 60 * 1000, retry: 1, refetchOnWindowFocus: false } as const;

export const useVacancies = () => useQuery({ queryKey: ['vacancies'], queryFn: publicApi.vacancies, ...options });

export const useCertificates = () =>
  useQuery({ queryKey: ['certificates'], queryFn: publicApi.certificates, ...options });

export const useCertificateImages = () =>
  useQuery({ queryKey: ['certificate-images'], queryFn: publicApi.certificateImages, ...options });

export const useServices = () => useQuery({ queryKey: ['services'], queryFn: publicApi.services, ...options });

export const useVisitingCard = () =>
  useQuery({ queryKey: ['visiting-card'], queryFn: publicApi.visitingCard, ...options });

// Employee card at /visiting-card/:slug. Not retried: an unknown path should show "not found" quickly.
export const useEmployeeCard = (slug: string | undefined) =>
  useQuery({
    queryKey: ['visiting-card', slug],
    queryFn: () => publicApi.employeeCard(slug as string),
    enabled: Boolean(slug),
    ...options,
    retry: false,
  });

export const useService = (slug: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: ['service', slug],
    queryFn: () => publicApi.service(slug as string),
    enabled: Boolean(slug) && enabled,
    ...options,
  });

// Announcements (top bar + homepage) and newsletter display settings. Refreshed every few
// minutes so scheduled announcements appear without a reload.
export const useAnnouncements = () =>
  useQuery({
    queryKey: ['announcements'],
    queryFn: publicApi.announcements,
    ...options,
    staleTime: 2 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  });

// About Us section (published content only). Short stale time and refetch on focus so a
// newly published version shows up without a hard reload; components fall back to
// FALLBACK_ABOUT if the request fails.
export const useAbout = () =>
  useQuery({
    queryKey: ['about'],
    queryFn: publicApi.about,
    ...options,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: true,
  });
