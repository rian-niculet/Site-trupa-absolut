'use client';

import { useEffect } from 'react';
import { useConsent } from './ConsentProvider';

/**
 * Blocks all non-essential analytics & marketing scripts until explicit GDPR consent.
 * Replace the console hooks below with your chosen GA4/PostHog/Pixel <Script> tags.
 */
export function ConditionalTrackingScripts() {
  const { consent } = useConsent();

  useEffect(() => {
    if (!consent) return;

    if (consent.analytics) {
      // Non-essential analytics SDK initialization belongs strictly inside this guard.
    }
    if (consent.marketing) {
      // Non-essential marketing pixel initialization belongs strictly inside this guard.
    }
  }, [consent]);

  if (!consent?.analytics && !consent?.marketing) {
    return null;
  }

  return null;
}
