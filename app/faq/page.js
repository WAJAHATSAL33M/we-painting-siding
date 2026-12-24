import { PageImageSeo, withPageSeo } from '../lib/page-seo';
import FaqPage from './faq-page';
import {faqGroups} from './faq-data';
import {FaqSchema} from '../components/seo-jsonld';
const faqQuestions=faqGroups.flatMap(g=>g.sections.flatMap(s=>s.questions.map(q=>[q.q,q.a])));
import '../approved-homepage.css';
import '../service-template.css';
import './faq-page.css';
export const metadata=withPageSeo('/faq', {alternates:{canonical:'https://wepaintsiding.com/faq'}});
export default function Page(){return <PageImageSeo path="/faq"><FaqSchema questions={faqQuestions}/><FaqPage/></PageImageSeo>}
