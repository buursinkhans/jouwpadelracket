import Link from 'next/link';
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
      <h1 className="text-2xl font-bold">Kennis over padelrackets</h1>
      <ul className="mt-4 grid gap-3">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link className="font-medium underline" href={`/kennis/${a.slug}`}>{a.title}</Link>
            <p className="text-sm">{a.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
