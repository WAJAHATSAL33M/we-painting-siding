import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import photos from '../data/siding-page-photos.json';
import ExteriorServicePage from '../components/exterior-service-page';
import { getService, serviceMetadata } from '../data/service-pages';
import '../approved-homepage.css';
import '../service-template.css';
import '../service-refinements.css';
import '../interior-service.css';
import '../exterior-painting/[service]/vinyl-page.css';

const service = getService('/siding-painting');
const baseMetadata = serviceMetadata(service);
const title = 'Siding Painting in Ontario | Vinyl, Aluminum & Wood';
const description = 'Repaint sound vinyl, aluminum or wood siding. We Paint Siding assesses the surface, plans preparation and helps you choose a finish. Request a free quote.';
const hero = photos['vinyl-house'];

const baselineMetadata = {
  ...baseMetadata,
  title,
  description,
  openGraph: {
    ...baseMetadata.openGraph,
    title,
    description,
    images: [{ url: hero.src, alt: hero.alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: hero.src, alt: hero.alt }] },
};

export const metadata = withPageSeo('/siding-painting', baselineMetadata);

export default function SidingPaintingPage() {
  return <PageImageSeo path="/siding-painting"><ExteriorServicePage service={service}/></PageImageSeo>
}
