import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import MainServiceSchema from '../components/main-service-schema';
import metaTitles from '../data/service-meta-titles.json';
import ReferenceInterior from './reference-interior';
import '../approved-homepage.css';
import '../exterior-painting/reference-exterior.css';
import './reference-interior.css';

const title = metaTitles['/interior-painting'];
const description = 'Interior painting for houses and condos across Ontario. Repaint walls, ceilings, trim, doors or kitchen cabinets. Request a free quote for your project.';
const url = 'https://wepaintsiding.com/interior-painting';
const image = {
  url: 'https://wepaintsiding.com/images/approved-home/living.webp',
  width: 1536,
  height: 1024,
  alt: 'Living room with white trim and garden-facing windows',
};

const baselineMetadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', locale: 'en_CA', siteName: 'We Paint Siding', url, title, description, images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export const metadata = withPageSeo('/interior-painting', baselineMetadata);

export default function InteriorPage() {
  return <PageImageSeo path="/interior-painting"><><ReferenceInterior /><MainServiceSchema name="Interior Painting" path="/interior-painting" description={description} /></></PageImageSeo>
}
