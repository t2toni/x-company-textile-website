import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export const HeroSlider: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [slideWidth, setSlideWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const slideCount = 4;

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setSlideWidth(containerRef.current.clientWidth || window.innerWidth);
      } else {
        setSlideWidth(window.innerWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slideCount);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % slideCount);
  };

  const marginRight = -1;
  const itemStep = slideWidth + marginRight;
  const translateX = -(activeIdx * itemStep);

  return (
    <div
      ref={containerRef}
      className="hero-section hero-slider owl-carousel owl-theme owl-loaded owl-drag"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="owl-stage-outer">
        <div
          className="owl-stage"
          style={{
            transform: `translate3d(${translateX}px, 0px, 0px)`,
            transition: 'all 0.6s ease',
            width: `${slideCount * itemStep}px`,
            display: 'flex',
          }}
        >
          {/* Slide 0: Color Melange & Fancy Yarn */}
          <div
            className={`owl-item${activeIdx === 0 ? ' active' : ''}`}
            style={{ width: `${slideWidth}px`, marginRight: `${marginRight}px`, flexShrink: 0 }}
          >
            <div className="hero-single" style={{ backgroundImage: 'url(/assets/img/bg3.jpg)' }}>
              <div className="hero-shape"></div>
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-7 col-lg-7">
                    <div className="hero-content">
                      <h6 className="hero-sub-title">X Company</h6>
                      <h1 className="hero-title">
                        Color <span> Melange</span> &amp; Fancy <span>Yarn</span>
                      </h1>
                      <p>
                        ■ Unlimited Shades. ■ Excellent Shade Uniformity. ■ Blends with Natural and
                        Synthetic Fibers.
                      </p>
                      <div className="hero-btn">
                        <Link to="/contact.php" className="theme-btn">
                          Contact Us<i className="far fa-long-arrow-right"></i>
                        </Link>
                        <Link to="/shades.php" className="theme-btn theme-btn2">
                          Shades<i className="far fa-long-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 1: Quality & Process Focus */}
          <div
            className={`owl-item${activeIdx === 1 ? ' active' : ''}`}
            style={{ width: `${slideWidth}px`, marginRight: `${marginRight}px`, flexShrink: 0 }}
          >
            <div
              className="hero-single hero-cert-slide"
              style={{ backgroundImage: 'url(/assets/img/process/prepratory.png)' }}
            >
              <div className="hero-shape"></div>
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-7 col-lg-7">
                    <div className="hero-content">
                      <h6 className="hero-sub-title">X Company Quality Commitment</h6>
                      <h2 className="hero-title">
                        Consistent <span>Quality</span> &amp; Craftsmanship
                      </h2>
                      <p>
                        ■ Versatile Yarn Counts. ■ Custom Color Blending. ■ Dedicated Support for
                        Textile Applications.
                      </p>
                      <div className="hero-btn">
                        <Link to="/company-in-breif.php" className="theme-btn">
                          About Us<i className="far fa-long-arrow-right"></i>
                        </Link>
                        <Link to="/cotton-melange-yarn.php" className="theme-btn theme-btn2">
                          Products<i className="far fa-long-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2: Melange Yarn Craftsmanship */}
          <div
            className={`owl-item${activeIdx === 2 ? ' active' : ''}`}
            style={{ width: `${slideWidth}px`, marginRight: `${marginRight}px`, flexShrink: 0 }}
          >
            <div className="hero-single" style={{ backgroundImage: 'url(/assets/img/5.jpeg)' }}>
              <div className="hero-shape"></div>
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-7 col-lg-7">
                    <div className="hero-content">
                      <h6 className="hero-sub-title">X Company</h6>
                      <h2 className="hero-title">
                        We <span>Create </span>Variety in <span>Melange</span> Yarn
                      </h2>
                      <p>
                        ■ Wide Color Palette. ■ Consistent Texture. ■ Tailored for Knitting and
                        Weaving.
                      </p>
                      <div className="hero-btn">
                        <Link to="/contact.php" className="theme-btn">
                          Contact Us<i className="far fa-long-arrow-right"></i>
                        </Link>
                        <Link to="/shades.php" className="theme-btn theme-btn2">
                          Shades<i className="far fa-long-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3: True Color of Melange */}
          <div
            className={`owl-item${activeIdx === 3 ? ' active' : ''}`}
            style={{ width: `${slideWidth}px`, marginRight: `${marginRight}px`, flexShrink: 0 }}
          >
            <div className="hero-single" style={{ backgroundImage: 'url(/assets/img/6.jpeg)' }}>
              <div className="hero-shape"></div>
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-md-7 col-lg-7">
                    <div className="hero-content">
                      <h6 className="hero-sub-title">X Company</h6>
                      <h2 className="hero-title">
                        True Color <span> of Melange</span>
                      </h2>
                      <p>
                        ■ Custom Shade Matching.
                        <br />■ Reliable Batch Consistency.
                        <br />■ Natural and Synthetic Fiber Blends.
                      </p>
                      <div className="hero-btn">
                        <Link to="/contact.php" className="theme-btn">
                          Contact Us<i className="far fa-long-arrow-right"></i>
                        </Link>
                        <Link to="/shades.php" className="theme-btn theme-btn2">
                          Shades<i className="far fa-long-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="owl-nav">
        <button type="button" role="presentation" className="owl-prev" onClick={prevSlide}>
          <i className="fal fa-long-arrow-left"></i>
        </button>
        <button type="button" role="presentation" className="owl-next" onClick={nextSlide}>
          <i className="fal fa-long-arrow-right"></i>
        </button>
      </div>
      <div className="owl-dots disabled"></div>
    </div>
  );
};
