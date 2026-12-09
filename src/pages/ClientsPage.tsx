import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

const PLACEHOLDER_PARTNERS = [
  { src: '/assets/img/partner/partner-1.svg', alt: 'Partner 1' },
  { src: '/assets/img/partner/partner-2.svg', alt: 'Partner 2' },
  { src: '/assets/img/partner/partner-3.svg', alt: 'Partner 3' },
  { src: '/assets/img/partner/partner-4.svg', alt: 'Partner 4' },
  { src: '/assets/img/partner/partner-5.svg', alt: 'Partner 5' },
  { src: '/assets/img/partner/partner-6.svg', alt: 'Partner 6' },
  { src: '/assets/img/partner/partner-7.svg', alt: 'Partner 7' },
  { src: '/assets/img/partner/partner-8.svg', alt: 'Partner 8' },
];

export const ClientsPage: React.FC = () => (
  <main className="main">
    <Breadcrumb
      title="Our Partners"
      activeLabel="Clients"
      bgImage="/assets/img/breadcrumb/11.jpg"
    />
    <div className="about-area py-120">
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto text-center">
            <span className="site-title-tagline">X Company Network</span>
            <h2 className="site-title mt-2">
              Placeholder <span>Partner Directory</span>
            </h2>
            <p className="mt-3">
              Generic partner placeholders for demonstration purposes. Original client names and
              brand references have been removed.
            </p>
          </div>
        </div>
        <div className="row justify-content-center">
          {PLACEHOLDER_PARTNERS.map((item) => (
            <div
              key={item.src}
              className="col-lg-3 col-md-4 col-sm-6 col-xs-6 col-6 text-center mb-lg-5 mb-4"
            >
              <div className="icon">
                <img alt={item.alt} src={item.src} className="img-fluid" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </main>
);
