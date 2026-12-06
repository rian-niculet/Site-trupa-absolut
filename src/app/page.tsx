import { after } from 'next/server';
import { headers } from 'next/headers';
import { getSessionUser } from '@/lib/auth';
import { getClientIpFromHeaders } from '@/lib/security/ip';
import { logIpActivity } from '@/lib/security/audit';
import { loadAllShows } from '@/lib/shows';
import { HeroSection } from '@/components/shows/HeroSection';
import { ShowShowcase } from '@/components/shows/ShowShowcase';
import { ManifestoSection } from '@/components/shows/ManifestoSection';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const headerList = await headers();
  const clientIp = getClientIpFromHeaders(headerList);
  const userAgent = headerList.get('user-agent');
  const sessionUser = await getSessionUser();

  after(async () => {
    await logIpActivity({
      ipAddress: clientIp,
      userId: sessionUser?.id ?? null,
      method: 'GET',
      path: '/',
      statusCode: 200,
      eventType: 'PAGE_VIEW',
      userAgent,
    });
  });

  const { shows: repertoire, isDemoMode } = await loadAllShows();

  return (
    <div>
      <HeroSection />
      <ShowShowcase shows={repertoire} isDemoMode={isDemoMode} />
      <ManifestoSection />
    </div>
  );
}
