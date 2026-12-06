'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

interface ConsentContextValue {
  consent: ConsentPreferences | null;
  showBanner: boolean;
  showModal: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: { analytics: boolean; marketing: boolean }) => void;
  openPreferences: () => void;
  closeModal: () => void;
}

const CONSENT_COOKIE_NAME = 'ta_consent';

const ConsentContext = createContext<ConsentContextValue | null>(null);

function readConsentCookie(): ConsentPreferences | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${CONSENT_COOKIE_NAME}=`));
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match.split('=')[1]));
    if (typeof parsed.analytics === 'boolean' && typeof parsed.marketing === 'boolean') {
      return {
        essential: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: String(parsed.updatedAt ?? new Date().toISOString()),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function writeConsentCookie(prefs: ConsentPreferences) {
  if (typeof document === 'undefined') return;
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(
    JSON.stringify(prefs)
  )}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secureFlag}`;
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentPreferences | null>(null);
  const [initialized, setInitialized] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setConsent(readConsentCookie());
    setInitialized(true);
  }, []);

  const commit = useCallback((analytics: boolean, marketing: boolean) => {
    const next: ConsentPreferences = {
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    writeConsentCookie(next);
    setConsent(next);
    setShowModal(false);
  }, []);

  const acceptAll = useCallback(() => commit(true, true), [commit]);
  const rejectNonEssential = useCallback(() => commit(false, false), [commit]);
  const savePreferences = useCallback(
    (prefs: { analytics: boolean; marketing: boolean }) =>
      commit(prefs.analytics, prefs.marketing),
    [commit]
  );

  return (
    <ConsentContext.Provider
      value={{
        consent,
        showBanner: initialized && consent === null && !showModal,
        showModal,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        openPreferences: () => setShowModal(true),
        closeModal: () => setShowModal(false),
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within ConsentProvider');
  }
  return ctx;
}
