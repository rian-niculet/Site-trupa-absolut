import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { getSessionUser } from '@/lib/auth';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { LanguageProvider } from '@/components/i18n/LanguageProvider';
import { ConsentProvider } from '@/components/gdpr/ConsentProvider';
import { CookieBanner } from '@/components/gdpr/CookieBanner';
import { ConditionalTrackingScripts } from '@/components/gdpr/ConditionalTrackingScripts';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackToTopButton } from '@/components/layout/BackToTopButton';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'https://trupa-absolut.ro'
  ),
  title: 'Trupa Absolut — Teatru, Artă & Spectacole',
  description:
    'Trupă de tineri cu pasiune pentru teatru — spectacole clasice, comedie și dramă la Casa de Cultură a Studenților Galați.',
  keywords: [
    'Trupa Absolut',
    'Trupa Absolut Galați',
    'Teatru Galați',
    'Casa de Cultură a Studenților Galați',
    'Gabriela Lovin',
    'spectacole teatru tineret',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ro_RO',
    url: 'https://trupa-absolut.ro',
    siteName: 'Trupa Absolut',
    title: 'Trupa Absolut — Teatru, Artă & Spectacole',
    description:
      'Trupă de tineri cu pasiune pentru teatru — spectacole clasice, comedie și dramă la Casa de Cultură a Studenților Galați.',
    images: [
      {
        url: '/images/logo-teatrul-absolut.jpg',
        width: 512,
        height: 512,
        alt: 'Logo Teatrul Absolut',
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getSessionUser();

  return (
    <html lang="ro" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen overflow-x-hidden bg-obsidian-950 font-sans text-ivory-100 antialiased selection:bg-crimson-700 selection:text-gold-200"
      >
        <ThemeProvider>
          <LanguageProvider>
            <ConsentProvider>
              <Navbar user={user} />
              <main className="min-h-[calc(100vh-180px)]">{children}</main>
              <Footer />
              <BackToTopButton />
              <CookieBanner />
              <ConditionalTrackingScripts />
            </ConsentProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
