import { PageImageSeo, withPageSeo } from './lib/page-seo';
import ApprovedHomepage from './components/approved-homepage';
import { LocalBusinessSchema } from './components/seo-jsonld';
import './approved-homepage.css';

const title = 'Siding Painting in Ontario | We Paint Siding';
const description = 'Exterior siding and window painting in Ontario. We paint vinyl, aluminum and wood siding, exterior window frames and trim. Request a free quote.';
const url = 'https://wepaintsiding.com/';
const image = {
  url: '/images/company/035-stunning-house-with-fresh-white-siding.webp',
  alt: 'White aluminum siding on a home exterior in Ontario',
};

const baselineMetadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'We Paint Siding', locale: 'en_CA', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export const metadata = withPageSeo('/', baselineMetadata);

export default function Home() {
  return <PageImageSeo path="/"><><ApprovedHomepage /><LocalBusinessSchema /></></PageImageSeo>
}
