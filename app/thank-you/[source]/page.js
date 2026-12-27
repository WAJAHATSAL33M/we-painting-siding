import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '../../components/site-chrome';
import { officePhone } from '../../data/contact-details';
import { confirmationPaths } from '../../lib/enquiry-confirmation';
import '../../approved-homepage.css';
import '../thank-you.css';

const confirmations = {
  home: {
    title: 'Thanks for requesting a quote',
    intro: 'We’ve received your painting quote request. We’ll review the details and get in touch to discuss the work you have in mind.',
    followUp: 'Need to add something to your request? Give us a call.',
    layout: 'quote',
  },
  contact: {
    title: 'Thanks for getting in touch',
    intro: 'Your message reached We Paint Siding. We’ll use the contact details you provided to follow up.',
    followUp: 'If you’d prefer to speak with us, call our office.',
    layout: 'contact',
  },
  service: {
    title: 'Thanks for your service enquiry',
    intro: 'We’ve received your enquiry. We’ll review which surfaces you want painted and follow up to discuss your project.',
    followUp: 'Call us if you’d like to add any details.',
    layout: 'standard',
  },
  location: {
    title: 'Thanks for your local quote request',
    intro: 'We’ve received your request and property location. We’ll review the project details and follow up about availability in your area.',
    followUp: 'Call us if you need to clarify your location or project details.',
    layout: 'standard',
  },
  exterior: {
    title: 'Thanks for your exterior painting request',
    intro: 'We’ve received your exterior project details. We’ll follow up to discuss the surfaces you want painted and what preparation may be needed.',
    followUp: 'Call us if you have any details to add.',
    layout: 'standard',
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(confirmationPaths).map(path => ({ source: path.split('/').at(-1) }));
}

export async function generateMetadata({ params }) {
  const { source } = await params;
  if (!Object.hasOwn(confirmations, source)) notFound();
  return {
    title: confirmations[source].title + ' | We Paint Siding',
    description: confirmations[source].intro,
    robots: { index: false, follow: true },
  };
}

export default async function EnquiryConfirmation({ params }) {
  const { source } = await params;
  if (!Object.hasOwn(confirmations, source)) notFound();
  const { title, intro, followUp, layout } = confirmations[source];

  return (
    <div className="approved-site">
      <a className="ah-skip" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className={'wps-confirmation wps-confirmation--' + layout}>
        <section className="wps-confirmation-card" aria-labelledby="confirmation-heading">
          <div className="wps-confirmation-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
              <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
              <path d="m14 24 7 7 13-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="wps-confirmation-copy">
            <h1 id="confirmation-heading">{title}</h1>
            <p>{intro}</p>
            <p>{followUp}</p>
            <div className="wps-confirmation-actions">
              <a className="ah-button" href="/">Return to homepage</a>
              <a className="wps-confirmation-contact" href={officePhone.href}>Contact us · {officePhone.label}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
