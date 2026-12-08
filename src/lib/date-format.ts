export function formatPerformanceDate(
  iso: string,
  timeTbd?: boolean,
  locale: 'ro' | 'en' = 'ro',
  dateTbd?: boolean
): string {
  if (dateTbd) {
    return locale === 'en'
      ? 'Date to be announced'
      : 'Data urmează să fie anunțată';
  }
  const d = new Date(iso);
  const intlLocale = locale === 'en' ? 'en-GB' : 'ro-RO';
  if (timeTbd) {
    const datePart = d.toLocaleDateString(intlLocale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return `${datePart} · ${
      locale === 'en'
        ? 'Time to be announced'
        : 'Ora urmează să fie anunțată'
    }`;
  }
  return d.toLocaleString(intlLocale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
