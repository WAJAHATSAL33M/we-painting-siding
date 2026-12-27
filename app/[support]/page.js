import {withPageSeo} from '../lib/page-seo';
import {notFound} from 'next/navigation';
import pages from '../data/support-pages.json';
import PageShell from '../support/page-shell';

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(p => ({support: p.slug}));
}
export async function generateMetadata({params}) {
  const {support} = await params;
  const p = pages.find(p => p.slug === support);
  return p ? withPageSeo('/'+support, {
    title: p.title,
    description: p.description,
    alternates: {canonical: 'https://wepaintsiding.com/'+support}
  }) : {};
}
export default async function SupportPage({params}) {
  const {support} = await params;
  const p = pages.find(p => p.slug === support);
  if (!p) notFound();
  return <PageShell>
    <article className="ah-container ed-plain-document">
      <header className="ed-plain-heading">
        <h1>{p.title}</h1>
        <p className="ed-updated">Last updated: <time dateTime="2026-10-17">October 17, 2026</time></p>
      </header>
      <div className="ed-prose">
        {p.sections.map(s => <section key={s.title}>
          <h2>{s.title}</h2>
          {s.paragraphs.map(t => <p key={t}>{t}</p>)}
          {s.links && <ul>{s.links.map(([label,href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
        </section>)}
      </div>
    </article>
  </PageShell>;
}
