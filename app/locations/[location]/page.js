import { PageImageSeo, withPageSeo } from '../../lib/page-seo';
import {notFound} from 'next/navigation';
import locations from '../../data/locations.json';
import content from '../../data/location-content.json';
import LocalPage from '../local-page';
import '../../approved-homepage.css';
import '../../service-template.css';
import '../reference-locations.css';
import '../local-page.css';
export const dynamicParams=false;
export function generateStaticParams(){return locations.map(({slug})=>({location:slug}))}
export async function generateMetadata({params}){const {location}=await params;const city=locations.find(l=>l.slug===location);return city?withPageSeo(`/locations/${location}`,{title:`Exterior Painting in ${city.name} | We Paint Siding`,description:`Plan exterior and siding painting in ${city.name}, Ontario. Explore siding, brick, stucco and exterior trim painting, preparation and local project options with We Paint Siding.`,alternates:{canonical:`https://wepaintsiding.com/locations/${location}`}}):{}}
export default async function LocationPage({params}){const {location}=await params;const city=locations.find(l=>l.slug===location);if(!city)notFound();return <PageImageSeo path={`/locations/${location}`}><LocalPage city={city} local={content[location]}/></PageImageSeo>}
