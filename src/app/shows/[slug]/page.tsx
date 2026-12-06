import { notFound } from 'next/navigation';
import { loadShowBySlug } from '@/lib/shows';
import { ShowDetailClient } from '@/components/shows/ShowDetailClient';

export const dynamic = 'force-dynamic';

export default async function ShowPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { show } = await loadShowBySlug(slug);

  if (!show) {
    notFound();
  }

  return <ShowDetailClient show={show} />;
}
