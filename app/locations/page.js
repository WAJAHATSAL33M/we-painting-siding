import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import ReferenceLocations from './reference-locations';
import '../approved-homepage.css';
import '../service-template.css';
import './reference-locations.css';
const baselineMetadata={title:'Painting Service Areas in Ontario | We Paint Siding',description:'Find exterior and interior painting in 25 Ontario communities. Explore local services, cabinet painting and project planning with We Paint Siding.',alternates:{canonical:'https://wepaintsiding.com/locations'}};
export const metadata = withPageSeo('/locations', baselineMetadata);

export default function LocationsPage(){return <PageImageSeo path="/locations"><ReferenceLocations/></PageImageSeo>}
