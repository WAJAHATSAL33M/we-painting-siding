import { PageImageSeo, withPageSeo } from '../../lib/page-seo';
import {notFound} from 'next/navigation';
import ServiceTemplate from '../../components/interior-detail-page';
import {allServices,getService,serviceMetadata} from '../../data/service-pages';
import '../../approved-homepage.css';
import '../../service-template.css';
import '../../service-refinements.css';
import '../../interior-service.css';
export const dynamicParams=false;
const prefix='/interior-painting/';
export function generateStaticParams(){return allServices.filter(s=>s.path.startsWith(prefix)).map(s=>({service:s.slug}))}
export async function generateMetadata({params}){const {service}=await params;const s=getService(prefix+service);return s?withPageSeo(s.path, serviceMetadata(s)):{}}
export default async function ServicePage({params}){const {service}=await params;const s=getService(prefix+service);if(!s)notFound();return <PageImageSeo path={s.path}><ServiceTemplate service={s}/></PageImageSeo>;}


import '../../exterior-painting/[service]/vinyl-page.css';
import '../../interior-detail.css';
