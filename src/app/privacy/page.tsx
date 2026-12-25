import { PRIVACY } from '@/content/privacy';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({ title: PRIVACY.title, description: PRIVACY.metaDescription, path: '/privacy' });

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-prose px-4 pt-8">
      <h1 className="text-4xl">{PRIVACY.title}</h1>
      <p className="mt-1 text-sm text-slate-600">
        Versie {PRIVACY.version}, laatst gewijzigd op <time dateTime={PRIVACY.updatedAt}>24-12-2026</time>
      </p>
      <p className="mt-4">{PRIVACY.intro}</p>
      {PRIVACY.sections.map((s) => (
        <section key={s.heading} className="mt-6">
          <h2 className="text-lg font-semibold">{s.heading}</h2>
          {s.paragraphs.map((p) => <p key={p} className="mt-2">{p}</p>)}
        </section>
      ))}
    </div>
  );
}
