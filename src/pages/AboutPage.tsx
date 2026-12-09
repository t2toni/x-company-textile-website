import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';

const OWNERS = [
  {
    name: 'Owner 1',
    role: 'Owner & Director',
    img: '/assets/img/about/owner1.jpg',
    to: '/chairman.php',
    active: false,
  },
  {
    name: 'Owner 2',
    role: 'Owner & Managing Director',
    img: '/assets/img/about/owner2.jpg',
    to: '/md-says.php',
    active: true,
  },
];

export const AboutPage: React.FC = () => {
  return (
    <main className="main">
      <Breadcrumb
        title="About Us"
        activeLabel="About Us"
        bgImage="/assets/img/breadcrumb/breadcrumb.jpg"
      />

      <div className="about-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about-left">
                <div className="about-img">
                  <img alt="" className="about-img-1" src="/assets/img/5.jpeg" />
                  <img alt="" className="about-img-2" src="/assets/img/6.jpeg" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-right">
                <div className="site-heading mb-3">
                  <span className="site-title-tagline">About Us</span>
                  <h2 className="site-title">
                    Reliable <span>Melange Yarn &amp; Spinning</span> Solutions
                  </h2>
                </div>
                <p className="about-text">
                  X Company provides color melange and specialty yarns tailored for knitting,
                  weaving, and home textile applications. Our workflows combine structured fiber
                  blending with attentive customer support.
                </p>
                <div className="about-list-wrapper">
                  <ul className="about-list list-unstyled">
                    <li>
                      <div className="icon">
                        <span className="fas fa-check-circle"></span>
                      </div>
                      <div className="text">
                        <p>Consistent shade matching across natural and synthetic fiber blends</p>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="fas fa-check-circle"></span>
                      </div>
                      <div className="text">
                        <p>Flexible batch sizes for sample development and bulk production</p>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <span className="fas fa-check-circle"></span>
                      </div>
                      <div className="text">
                        <p>Dedicated quality checks at every stage of spinning and finishing</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="about-solutions">
                  <div className="about-solutions-icon">
                    <span className="fad fa-chart-pie"></span>
                  </div>
                  <div className="about-solutions-text-box">
                    <p className="about-solutions-tex">
                      X Company delivers tailored melange yarn options
                      <br /> designed for modern textile production.
                    </p>
                  </div>
                </div>
                <Link className="theme-btn" to="/company-in-breif.php">
                  Discover More <i className="far fa-long-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="counter-area pt-50 pb-50">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-sm-6">
              <div className="counter-box">
                <div className="icon">
                  <i className="flaticon-tv-monitor"></i>
                </div>
                <span className="counter">700</span>
                <h6 className="title">+ Shade Options</h6>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-box">
                <div className="icon">
                  <i className="flaticon-recommendation"></i>
                </div>
                <span className="counter">8</span>
                <h6 className="title">+ Yarn Categories</h6>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-box">
                <div className="icon">
                  <i className="flaticon-users"></i>
                </div>
                <span className="counter">3</span>
                <h6 className="title">+ Process Stages</h6>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6">
              <div className="counter-box">
                <div className="icon">
                  <i className="flaticon-diamond"></i>
                </div>
                <span className="counter">100</span>
                <h6 className="title">% Quality Focus</h6>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="skill-area py-120">
        <div className="container">
          <div className="skill-wrapper">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6 col-12">
                <div className="skill-left">
                  <div className="skill-img">
                    <img alt="thumb" src="/assets/img/skill/01.jpg" />
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-12">
                <div className="skill-right">
                  <span className="site-title-tagline">Our Capabilities</span>
                  <h2 className="site-title">
                    Focused on <span>Consistent Textile</span> Quality
                  </h2>
                  <p className="skill-details">
                    From preparatory fiber mixing to final yarn finishing, X Company aligns every
                    stage with clear quality benchmarks and responsive customer support.
                  </p>
                  <div className="skills-section">
                    <div className="progress-box">
                      <h5>
                        Shade Consistency <span className="pull-right">95%</span>
                      </h5>
                      <div className="progress">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: '95%' }}
                        ></div>
                      </div>
                    </div>
                    <div className="progress-box">
                      <h5>
                        Blend Versatility <span className="pull-right">90%</span>
                      </h5>
                      <div className="progress">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: '90%' }}
                        ></div>
                      </div>
                    </div>
                    <div className="progress-box">
                      <h5>
                        On-Time Sampling <span className="pull-right">92%</span>
                      </h5>
                      <div className="progress">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: '92%' }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <Link className="theme-btn mt-5" to="/shades.php">
                    Explore Shades <i className="far fa-arrow-right"></i>
                  </Link>
                </div>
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
                  Meet <span>Owners</span>
                </h2>
                <div className="heading-divider"></div>
                <p>
                  X Company is led by Owner 1 and Owner 2, dedicated to maintaining quality and
                  customer trust across all textile operations.
                </p>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            {OWNERS.map((m) => (
              <div className="col-md-5 col-lg-4 col-xl-4" key={m.name}>
                <div className={`team-item${m.active ? ' active' : ''}`}>
                  <img alt={m.name} src={m.img} />
                  <div className="team-social">
                    <a href="https://example.com" target="_blank" rel="noreferrer" aria-label="Website">
                      <i className="fas fa-globe"></i>
                    </a>
                    <a href="mailto:abcd@gmail.com" aria-label="Email">
                      <i className="far fa-envelope"></i>
                    </a>
                  </div>
                  <div className="team-content">
                    <div className="team-bio">
                      <h5>
                        <Link to={m.to}>{m.name}</Link>
                      </h5>
                      <span>{m.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
