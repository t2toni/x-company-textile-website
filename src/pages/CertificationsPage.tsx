import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

const QUALITY_PILLARS = [
  {
    icon: 'far fa-check-circle',
    title: 'Raw Material Inspection',
    description:
      'Incoming natural and synthetic fibers are checked for consistency, staple length, and cleanliness before blending.',
  },
  {
    icon: 'far fa-sliders-h',
    title: 'Shade Uniformity Control',
    description:
      'Controlled color proportioning and web matching help maintain repeatable melange shades across production lots.',
  },
  {
    icon: 'far fa-shield-check',
    title: 'In-House Testing Lab',
    description:
      'Yarn count, evenness, strength, and color fastness are evaluated to support knitting and weaving requirements.',
  },
  {
    icon: 'far fa-box-check',
    title: 'Final Dispatch Review',
    description:
      'Finished yarn cones undergo visual and weight verification prior to packaging and shipment.',
  },
];

export const CertificationsPage: React.FC = () => (
  <main className="main">
    <Breadcrumb
      title="QUALITY STANDARDS"
      activeLabel="Quality Standards"
      bgImage="/assets/img/breadcrumb/4.jpg"
    />
    <div className="about-area py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto text-center">
            <span className="site-title-tagline">X Company Assurance</span>
            <h2 className="site-title mt-2">
              Internal Quality <span>Standards</span>
            </h2>
            <p className="mt-3">
              Placeholder overview of quality assurance practices at X Company. Specific third-party
              certifications and accreditations are omitted in this development build.
            </p>
          </div>
        </div>
        <div className="row">
          {QUALITY_PILLARS.map((item) => (
            <div key={item.title} className="col-lg-3 col-md-6 mb-4">
              <div
                className="service-item h-100"
                style={{ padding: '28px 22px', textAlign: 'center' }}
              >
                <div className="service-icon" style={{ margin: '0 auto 18px' }}>
                  <i className={item.icon}></i>
                </div>
                <h4 className="service-title" style={{ fontSize: '18px' }}>
                  {item.title}
                </h4>
                <p className="service-text mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </main>
);
