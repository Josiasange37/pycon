import { guideMarkdown } from '../../../lib/brand';

export const dynamic = 'force-static';

// The address the file links point to: production on Vercel, where this guide is served.
const ORIGIN = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'pycon-nine.vercel.app'}`;

/** The whole guide as one file, built from the same content as the page. */
export function GET() {
  return new Response(guideMarkdown(ORIGIN), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': 'attachment; filename="pycon-cameroon-2027-brand-guide.md"',
    },
  });
}
