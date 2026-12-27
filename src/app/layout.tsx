import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Link from 'next/link';
import './globals.css';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SITE_NAME, SITE_URL, CONTACT_EMAIL, pageMetadata } from '@/lib/site';

// Self-hosted by next/font at build time: the visitor's browser never calls Google.
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', display: 'swap' });

const NAV = [
  { href: '/rackets', label: 'Rackets' },
  { href: '/vergelijk', label: 'Vergelijken' },
  { href: '/kennis', label: 'Kennisbank' },
];

export const viewport: Viewport = { themeColor: '#0b5c66' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ description: DEFAULT_DESCRIPTION, path: '/' }),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="nl" className={`h-full antialiased ${bricolage.variable} ${instrumentSans.variable}`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-inkt">
        <a href="#inhoud" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-inkt focus:px-5 focus:py-3 focus:text-sm focus:text-white">
          Direct naar de inhoud
        </a>
        <p className="bg-inkt px-4 py-2 text-center text-xs text-white/85">Vergoedingen tellen niet mee in het advies</p>
        <header className="sticky top-0 z-40 border-b border-rand bg-white/95 backdrop-blur-md">
          <nav className="wrap flex flex-wrap items-center gap-x-5 gap-y-1 py-2.5" aria-label="Hoofdmenu">
            <Link href="/" className="mr-auto flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-court">
                <span className="size-3.5 rounded-full bg-bal" />
              </span>
              Racketadvies
              <span className="sr-only">, naar de homepage van {SITE_NAME}</span>
            </Link>
            <Link href="/racketwijzer" className="btn order-2 min-h-10 bg-bal px-4 py-2 text-sm hover:bg-bal-donker sm:order-3">Racketwijzer</Link>
            <ul className="order-3 flex w-full gap-5 text-sm font-medium sm:order-2 sm:w-auto">
              {NAV.map((item) => (
                <li key={item.href}><Link className="inline-block py-1" href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="inhoud" tabIndex={-1} className="flex-1 pb-12 focus:outline-none">{children}</main>
        <footer className="bg-court-donker py-10 text-sm text-white/85 [&_:focus-visible]:outline-white">
          <div className="wrap grid gap-6 sm:grid-cols-[2fr_1fr]">
            <div>
              <p className="font-heading text-lg font-bold text-white">{SITE_NAME}</p>
              <p className="mt-2 max-w-prose">
                Deze site verkoopt zelf niets: kopen gaat bij de partnerwinkel, de winkel is de verkoper. Voor een aankoop
                via een partnerlink krijgt deze site een vergoeding; die telt niet mee in het advies.
              </p>
            </div>
            <ul className="grid content-start gap-2">
              <li><Link href="/racketwijzer">Racketwijzer</Link></li>
              <li><Link href="/rackets">Alle rackets</Link></li>
              <li><Link href="/vergelijk">Rackets vergelijken</Link></li>
              <li><Link href="/kennis">Kennisbank</Link></li>
              <li><Link href="/zo-werkt-ons-advies">Zo werkt ons advies</Link></li>
              <li><Link href="/privacy">Privacyverklaring</Link></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
