/** The same page top everywhere: eyebrow, title and intro on a soft band. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-b from-mist to-white">
      <div className="wrap pb-4 pt-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
        {children && <div className="lead mt-4 max-w-2xl">{children}</div>}
      </div>
    </div>
  );
}
