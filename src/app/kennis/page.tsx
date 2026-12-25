import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ARTICLES } from '@/content/articles';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Kennis over padelrackets',
  description: 'Uitleg over vorm, balans, gewicht en je eerste padelracket.',
  path: '/kennis',
});

export default function KennisPage() {
  return (
    <>
      <PageHeader eyebrow="Kennisbank" title="Kennis over padelrackets">
        <p>Korte uitleg om zelf beter te kiezen.</p>
      </PageHeader>
      <ul className="wrap mt-4 grid gap-3 sm:grid-cols-2">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link className="card card-link block h-full p-5" href={`/kennis/${a.slug}`}>
              <span className="block font-heading text-lg font-bold leading-snug">{a.title}</span>
              <span className="mt-2 block text-sm text-lijngrijs">{a.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
