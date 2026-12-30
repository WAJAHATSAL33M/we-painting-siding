import './globals.css';
import './clean-layout.css';
import './responsive.css';
import './home-mockup.css';
import './inner-theme.css';
import './site-chrome.css';
import './site-effects.css';
import './area-map.css';
import './layout-refinements.css';
import SiteEffects from './components/site-effects';
const googleTagManager = "(function () {\n  if (/^\\/admin-wps(?:\\/|$)/i.test(window.location.pathname)) return;\n  window.dataLayer = window.dataLayer || [];\n  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });\n  const tag = document.createElement('script');\n  tag.async = true;\n  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-PFZLV8JN';\n  document.head.appendChild(tag);\n})();";
export const metadata={metadataBase:new URL('https://wepaintsiding.com'),verification:{google:'GBNBxU3Oi6VG571m00FAUdUXehwBp4HnjwAMdLIsoNs'},title:'Exterior & Siding Painting Services in GTA and Ontario',description:'Explore exterior painting and siding painting services in the GTA and Ontario, including brick, stucco, windows, doors and exterior trim.',openGraph:{type:'website',locale:'en_CA',siteName:'We Paint Siding',images:[{url:'https://wepaintsiding.com/images/exterior/house.webp',width:1536,height:1024,alt:'Freshly painted exterior on an Ontario home'}]},twitter:{card:'summary_large_image',images:['https://wepaintsiding.com/images/exterior/house.webp']}};
export default function Layout({children}){return <html lang="en"><head><link rel="preload" href="/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/poppins-latin-800-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><script dangerouslySetInnerHTML={{__html:googleTagManager}}/></head><body>{children}<SiteEffects/></body></html>}
