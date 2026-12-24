import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL, CONTACT_EMAIL, pageMetadata } from '@/lib/site';

export const viewport: Viewport = { themeColor: '#0a7e6b' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ description: DEFAULT_DESCRIPTION, path: '/' }),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="nl" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-inkt">
        <header className="border-b border-slate-200">
          <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 p-4" aria-label="Hoofdmenu">
            <Link href="/" className="font-semibold">{SITE_NAME}</Link>
            <ul className="flex gap-4 text-sm">
              <li><Link href="/racketwijzer">Racketwijzer</Link></li>
              <li><Link href="/rackets">Rackets</Link></li>
              <li><Link href="/kennis">Kennis</Link></li>
            </ul>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 p-4">{children}</main>
        <footer className="border-t border-slate-200 p-4 text-sm text-slate-600">
          <p className="mx-auto max-w-4xl">
            jouwpadelracket.nl verkoopt zelf niets: kopen gaat bij de partnerwinkel, de winkel is de verkoper. Voor een
            aankoop via een partnerlink krijgt deze site een vergoeding; die telt niet mee in het advies. Vragen:{' '}
            <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.{' '}
            <Link className="underline" href="/privacy">Privacyverklaring</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
