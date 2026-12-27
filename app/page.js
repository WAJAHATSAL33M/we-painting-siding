import { PageImageSeo, withPageSeo } from './lib/page-seo';
import ApprovedHomepage from './components/approved-homepage';
import { LocalBusinessSchema } from './components/seo-jsonld';
import './approved-homepage.css';

const title = 'Siding Painting & Exterior Painting GTA | We Paint Siding';
const description = 'Professional siding painting and exterior painting across the GTA and Ontario. Repaint vinyl, aluminum and wood siding with suitable coatings. Request a free painting quote.';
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
