import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES, getArticle } from '@/content/articles';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<'/kennis/[slug]'>) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({ title: article.title, description: article.description, path: `/kennis/${article.slug}` });
}

export default async function ArticlePage({ params }: PageProps<'/kennis/[slug]'>) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return (
    <article className="mx-auto max-w-prose px-4 pt-8">
      <h1 className="text-4xl">{article.title}</h1>
      <p className="mt-1 text-sm text-slate-600">
        Door de redactie van jouwpadelracket.nl. Gepubliceerd {article.published}, bijgewerkt {article.updated}.
      </p>
      <p className="lead mt-5">{article.intro}</p>
      {article.sections.map((s) => (
        <section key={s.heading} className="mt-8">
          <h2 className="text-2xl">{s.heading}</h2>
          {s.paragraphs.map((p) => <p key={p} className="mt-2">{p}</p>)}
        </section>
      ))}
      <p className="mt-6">
        <Link className="btn bg-bal hover:bg-bal-donker" href="/racketwijzer">Doe de racketwijzer</Link>
      </p>
      <h2 className="mt-10 text-lg font-bold">Bronnen</h2>
      <p className="text-sm">Redactionele uitleg, nog niet op een eigen test gebaseerd.</p>
      <ul className="mt-1 list-disc pl-5 text-sm">
        {article.sources.map((s) => (
          <li key={s.url}><a className="underline" href={s.url} rel="nofollow noopener" target="_blank">{s.label}</a></li>
        ))}
      </ul>
    </article>
  );
}
