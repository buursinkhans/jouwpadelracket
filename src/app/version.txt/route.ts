export const dynamic = 'force-static';

/** Line 1: the commit of this build (Netlify sets COMMIT_REF). Line 2: build time. Read by the publication workflow. */
export function GET() {
  return new Response(`${process.env.COMMIT_REF ?? 'lokaal'}\n${new Date().toISOString()}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
