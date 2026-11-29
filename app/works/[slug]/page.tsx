import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseBody } from '@/components/CaseBody';
import { cases, getCase } from '@/lib/cases';

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return { title: 'rez — works' };
  const title = `rez — ${item.title.join(' ')}`;
  const description = item.lede.slice(0, 180);
  return {
    title,
    description,
    openGraph: { title, description, type: 'article' },
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getCase(slug)) notFound();
  return <CaseBody slug={slug} />;
}
