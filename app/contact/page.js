import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import ReferenceContact from './reference-contact';
import '../approved-homepage.css';
import './reference-contact.css';
const baselineMetadata={title:'Contact We Paint Siding | Request a Painting Quote',description:'Plan exterior or interior painting across Ontario. Share your project details, choose your service and prepare photos for your painting quote request.',alternates:{canonical:'https://wepaintsiding.com/contact'}};
export const metadata = withPageSeo('/contact', baselineMetadata);

export default function ContactPage(){return <PageImageSeo path="/contact"><ReferenceContact/></PageImageSeo>}
