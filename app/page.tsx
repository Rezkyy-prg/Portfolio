import { desc, eq } from 'drizzle-orm';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { DitherBand } from '@/components/Dither';
import { Footer, Marquee } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Skills } from '@/components/Skills';
import { SiteFrame } from '@/components/SiteFrame';
import { ScrollProvider } from '@/lib/scroll';
import { UiProvider } from '@/components/UiProvider';
import { Words, type Word } from '@/components/Words';
import { db, ensureSchema } from '@/lib/db';
import { testimonials } from '@/lib/schema';
import { getGithubProfile } from '@/lib/github';

export const revalidate = 30;

async function getWords(): Promise<Word[]> {
  try {
    await ensureSchema();
    const rows = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.status, 'approved'))
      .orderBy(desc(testimonials.createdAt))
      .limit(12);

    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      handle: r.handle,
      role: r.role,
      message: r.message,
      createdAt: r.createdAt,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const [profile, words] = await Promise.all([getGithubProfile(), getWords()]);

  return (
    <UiProvider>
      <ScrollProvider>
        <SiteFrame>
          <Hero profile={profile} />
          <Marquee />
          <About />
          <DitherBand from="light" height={52} />
          <Skills />
          <Words initial={words} />
          <DitherBand from="dark" height={40} />
          <Contact />
          <Footer />
        </SiteFrame>
      </ScrollProvider>
    </UiProvider>
  );
}
