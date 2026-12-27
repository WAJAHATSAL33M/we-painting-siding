import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import AboutReference from './reference-about';
import '../approved-homepage.css';
import './reference-about.css';
const baselineMetadata={title:'About We Paint Siding | Painting With Care in Ontario',description:'Exterior and siding painting with care across Ontario. Discover our story, local approach and exterior surface preparation.',alternates:{canonical:'https://wepaintsiding.com/about'}};
export const metadata = withPageSeo('/about', baselineMetadata);

export default function AboutPage(){return <PageImageSeo path="/about"><AboutReference/></PageImageSeo>}
