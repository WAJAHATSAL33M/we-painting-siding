import ApprovedHomepage from './components/approved-homepage';
import { LocalBusinessSchema } from './components/seo-jsonld';
import './approved-homepage.css';

const title = 'Siding Painting in Ontario | We Paint Siding';
const description = 'Siding painting for sound vinyl, aluminum and wood. We Paint Siding also paints home interiors and kitchen cabinets. Request a free painting quote in Ontario.';
const url = 'https://wepaintsiding.com/';
const image = {
  url: '/images/company/035-stunning-house-with-fresh-white-siding.webp',
  alt: 'White siding and a covered porch on a two-storey home',
};

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'We Paint Siding', locale: 'en_CA', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function Home() {
  return <><ApprovedHomepage /><LocalBusinessSchema /></>;
}
