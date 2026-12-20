import { workProjects } from '../../lib/project-gallery';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return workProjects.map(({ id }) => ({ id }));
}

export async function GET(_request, { params }) {
  const { id } = await params;
  const project = workProjects.find(entry => entry.id === id);
  const headers = { 'X-Robots-Tag': 'noindex' };
  if (!project) return new Response(null, { status: 404, headers });

  return Response.json(project.photos, {
    headers: { ...headers, 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' },
  });
}
