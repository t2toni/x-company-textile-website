import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroSlider } from '../components/HeroSlider';
import { PartnerSlider } from '../components/PartnerSlider';

const HOME_PARTNERS = [
  { src: '/assets/img/partner/partner-1.svg', alt: 'Partner 1' },
  { src: '/assets/img/partner/partner-2.svg', alt: 'Partner 2' },
  { src: '/assets/img/partner/partner-3.svg', alt: 'Partner 3' },
  { src: '/assets/img/partner/partner-4.svg', alt: 'Partner 4' },
  { src: '/assets/img/partner/partner-5.svg', alt: 'Partner 5' },
  { src: '/assets/img/partner/partner-6.svg', alt: 'Partner 6' },
  { src: '/assets/img/partner/partner-7.svg', alt: 'Partner 7' },
];

export const HomePage: React.FC = () => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <main className="main">
      <HeroSlider />

      <div className="row align-items-center">
        <Link to="/investors.php" className="theme-btn theme-btn4">
          Investor Relations &amp; Information <i className="far fa-long-arrow-right"></i>
        </Link>
      </div>

      <div className="about-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about-left">
                <div className="about-img">
                  <img className="about-img-1" src="/assets/img/about/a1.jpg" alt="about-img-1" />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-right">
                <div className="site-heading mb-3">
                  <span className="site-title-tagline">COMPANY IN BRIEF</span>
                  <h2 className="site-title index-h2-title">
                    The story of <span>true color of melange</span>
                  </h2>
                </div>
                <p className="about-text">
                  X Company produces quality color melange yarn for hosiery, woven, and home
                  textile applications. Our team is dedicated to delivering consistent yarn quality,
                  versatile fabric options, and responsive customer support across every order.
                </p>
                <p className="about-text">
                  Focused on reliable textile spinning and color blending, X Company offers a broad
                  spectrum of melange yarn across varied counts, shades, and batch sizes to match
                  evolving buyer specifications and production timelines.
                </p>
                <p className="about-text">
                  Operating from our facility at Company Address, India, X Company combines modern
                  spinning workflows with structured quality inspection practices. Every batch is
                  developed to maintain uniform shade consistency, clean fiber handling, and
                  dependable performance for knitting and weaving partners.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="team-area bg py-120">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mx-auto">
              <div className="site-heading text-center">
                <span className="site-title-tagline">Leadership</span>
                <h2 className="site-title">
                  Meet <span>Experts</span>
                </h2>
                <div className="heading-divider"></div>
                <p>
                  X Company is guided by experienced leadership focused on consistent quality,
                  flexible production, and long-term textile partnerships.
                </p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-5 col-lg-4 col-xl-4">
              <div className="team-item">
                <img src="/assets/img/about/owner1.jpg" alt="Owner 1" />
                <div className="team-content">
                  <div className="team-bio">
                    <h5>
                      <Link to="/chairman.php">Owner 1</Link>
                    </h5>
                    <span>Owner &amp; Director</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-5 col-lg-4 col-xl-4">
              <div className="team-item active">
                <img src="/assets/img/about/owner2.jpg" alt="Owner 2" />
                <div className="team-content">
                  <div className="team-bio">
                    <h5>
                      <Link to="/md-says.php">Owner 2</Link>
                    </h5>
                    <span>Owner &amp; Managing Director</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="service-area bg py-120">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mx-auto">
              <div className="site-heading text-center">
                <span className="site-title-tagline">HIGHLIGHTS</span>
                <h2 className="site-title">COMPANY HIGHLIGHTS</h2>
                <div className="heading-divider"></div>
                <p>
                  Organized raw material storage and modern textile processing lines supporting
                  reliable melange yarn production.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="service-item">
                <div className="service-icon">
                  <i className="flaticon-analytics"></i>
                </div>
                <h3 className="service-title">
                  <Link to="/shades.php">Automated Dyeing</Link>
                </h3>
                <p className="service-text">
                  Modern automated machinery supports repeatable fiber dyeing and consistent shade
                  reproduction.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="service-item">
                <div className="service-icon">
                  <i className="flaticon-bank"></i>
                </div>
                <h3 className="service-title">
                  <Link to="/shades.php">Precision Drying</Link>
                </h3>
                <p className="service-text">
                  Controlled drying systems ensure uniform moisture levels across finished yarn
                  cones.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="service-item">
                <div className="service-icon">
                  <i className="flaticon-money-bag"></i>
                </div>
                <h3 className="service-title">
                  <Link to="/shades.php">Timely Sampling</Link>
                </h3>
                <p className="service-text">
                  Sample requests and lab color matches are prepared promptly to keep production on
                  schedule.
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 col-xl-3">
              <div className="service-item">
                <div className="service-icon">
                  <i className="flaticon-money-1"></i>
                </div>
                <h3 className="service-title">
                  <Link to="/shades.php">Color Fastness</Link>
                </h3>
                <p className="service-text">
                  Tested dye formulations support dependable wash, rub, and light fastness across
                  garment uses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="process-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mx-auto">
              <div className="site-heading text-center">
                <span className="site-title-tagline">Working Process</span>
                <h2 className="site-title">
                  How It <span>Works</span>
                </h2>
                <div className="heading-divider"></div>
                <p>
                  X Company delivers reliable color melange yarn engineered for hosiery, woven, and
                  home textile production.
                </p>
              </div>
            </div>
          </div>
          <div className="row justify-content-between">
            <div className="col-lg-3 col-md-6 text-center mb-30">
              <div className="process-single">
                <div className="icon">
                  <span>01</span>
                  <img src="/assets/img/process/01.jpg" alt="process1" />
                </div>
                <h4>PROCESSING</h4>
                <p>
                  Draw frame sliver is fed into simplex machinery capable of supporting flexible
                  production quantities.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 text-center mb-30">
              <div className="process-single">
                <div className="icon">
                  <span>02</span>
                  <img src="/assets/img/process/02.jpg" alt="process2" />
                </div>
                <h4>PREPARATORY</h4>
                <p>
                  The mixing department blends raw and dyed fibers using controlled proportioning
                  systems for even shades.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 text-center mb-30">
              <div className="process-single">
                <div className="icon">
                  <span>03</span>
                  <img src="/assets/img/process/03.jpg" alt="process3" />
                </div>
                <h4>SPINNING INTEGRATION</h4>
                <p>
                  Converted fibers pass through blow room, carding, drawing, combing, simplex, and
                  ring frame stages.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 text-center mb-30">
              <div className="process-single">
                <div className="icon">
                  <span>04</span>
                  <img src="/assets/img/process/04.jpg" alt="process4" />
                </div>
                <h4>FINISHING</h4>
                <p>
                  Finished melange yarn is dispatched after routine quality checks and structured
                  inspection steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="video-area" style={{ backgroundImage: 'url(/assets/img/video-bg.jpeg)' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="video-wrapper">
                <a
                  className="play-btn popup-youtube"
                  href="#video-preview"
                  aria-label="Play company overview video"
                  onClick={(e) => {
                    e.preventDefault();
                    setVideoOpen(true);
                  }}
                >
                  <i className="fas fa-play"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="choose-area bg py-120">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="choose-left">
                <div className="site-heading mb-3">
                  <span className="site-title-tagline">Why Choose Us</span>
                  <h2 className="site-title my-3">Imagine Melange. Believe in X Company.</h2>
                </div>
                <p>
                  Our dedicated sampling unit prepares custom trial lots and new shade developments
                  quickly so customers can evaluate fabric handfeel and color balance prior to bulk
                  production.
                </p>
                <p>
                  In the web matching section, target shades requested by clients are formulated
                  using carefully proportioned natural and synthetic fiber blends.
                </p>
                <p>
                  Raw cotton, dyed fiber, and synthetic stock are organized in dedicated warehouse
                  zones with structured inventory tracking for smooth order fulfillment.
                </p>
                <Link to="/contact.php" className="theme-btn">
                  Contact Us <i className="far fa-long-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PartnerSlider items={HOME_PARTNERS} />

      <div className="cta-area pt-50 pb-50">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-12 col-lg-12">
              <div className="cta-content">
                <h3 style={{ textAlign: 'center' }}>
                  To maintain consistent yarn standards, our testing facility uses modern
                  laboratory inspection equipment across every stage.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div className="yt-lightbox-backdrop" onClick={() => setVideoOpen(false)}>
          <div className="yt-lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="yt-lightbox-close"
              aria-label="Close video"
              onClick={() => setVideoOpen(false)}
            >
              ×
            </button>
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                padding: '32px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
              }}
            >
              <i
                className="fas fa-film"
                style={{ fontSize: '48px', color: '#8cbc43', marginBottom: '16px' }}
              ></i>
              <h3 style={{ color: '#fff', marginBottom: '8px' }}>X Company Overview</h3>
              <p style={{ color: '#cbd5e1', maxWidth: '460px', marginBottom: 0 }}>
                Placeholder media preview for X Company spinning and melange yarn demonstration.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
