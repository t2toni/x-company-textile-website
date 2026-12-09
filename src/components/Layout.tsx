import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const CURRENT_YEAR = new Date().getFullYear();

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isFixedNav, setIsFixedNav] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const routeKey = `${location.pathname}${location.search}`;
  const mobileMenuOpen = menuOpenPath === routeKey;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [routeKey]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setIsFixedNav(y > 50);
      setShowScrollTop(y > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMobileDropdown = (key: string, e: React.MouseEvent) => {
    if (window.innerWidth < 992) {
      e.preventDefault();
      setOpenMobileDropdown((prev) => (prev === key ? null : key));
    } else {
      e.preventDefault();
    }
  };

  const currentYear = CURRENT_YEAR;

  return (
    <>
      <div className="sticky-container">
        <ul className="sticky">
          <li>
            <a href="tel:+910000000000" aria-label="Call X Company">
              <i className="fa">
                <img src="/assets/img/phone.png" alt="phone" />
              </i>
            </a>
          </li>
          <li>
            <a
              href="https://example.com"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <i className="fa">
                <img src="/assets/img/whatsapp.png" alt="whatsapp" />
              </i>
            </a>
          </li>
        </ul>
      </div>

      <header className="header">
        <div className="header-top">
          <div className="container">
            <div className="header-top-wrapper">
              <div className="header-top-left">
                <div className="header-top-contact">
                  <ul>
                    <li>
                      <a href="#address" onClick={(e) => e.preventDefault()}>
                        <i className="far fa-map-marker-alt"></i> Company Address, India
                      </a>
                    </li>
                    <li>
                      <a href="mailto:abcd@gmail.com">
                        <i className="far fa-envelope"></i>
                        <span>Email:</span>{' '}
                        <span>abcd@gmail.com</span>
                      </a>
                    </li>
                    <li>
                      <a href="#opening" onClick={(e) => e.preventDefault()}>
                        <i className="far fa-clock"></i>
                        <span>Opening:</span> Mon - Sat (10AM - 6.30PM)
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="header-top-right">
                <div className="header-top-social">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                  >
                    <i className="fab fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="main-navigation">
          <nav className={`navbar navbar-expand-lg${isFixedNav ? ' fixed-top' : ''}`}>
            <div className="container">
              <Link className="navbar-brand" to="/index.php">
                <span className="x-text-logo">
                  <span className="x-text-logo-mark">X</span>
                  <span>X Company</span>
                </span>
              </Link>
              <div className="mobile-menu-right">
                <button
                  className="navbar-toggler"
                  type="button"
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle navigation"
                  onClick={() => setMenuOpenPath((v) => (v === routeKey ? null : routeKey))}
                >
                  <span className="navbar-toggler-icon">
                    <i className="far fa-stream"></i>
                  </span>
                </button>
              </div>
              <div
                className={`collapse navbar-collapse${mobileMenuOpen ? ' show' : ''}`}
                id="main_nav"
              >
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item">
                    <Link
                      className={`nav-link${
                        location.pathname === '/' || location.pathname === '/index.php'
                          ? ' active'
                          : ''
                      }`}
                      to="/index.php"
                    >
                      Home
                    </Link>
                  </li>

                  <li className="nav-item dropdown">
                    <a
                      className={`nav-link dropdown-toggle${
                        openMobileDropdown === 'about' ? ' show' : ''
                      }`}
                      href="#about"
                      onClick={(e) => toggleMobileDropdown('about', e)}
                    >
                      About
                    </a>
                    <ul
                      className={`dropdown-menu fade-up${
                        openMobileDropdown === 'about' ? ' show' : ''
                      }`}
                    >
                      <li>
                        <Link className="dropdown-item" to="/company-in-breif.php">
                          Company in Brief
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/chairman.php">
                          Owner 1&apos;s Message
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/md-says.php">
                          Owner 2&apos;s Message
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/join-md-convays.php">
                          Leadership Vision
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/company-highlight.php">
                          Company Highlights
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/certifications.php">
                          Quality Standards
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="nav-item dropdown">
                    <a
                      className={`nav-link dropdown-toggle${
                        openMobileDropdown === 'process' ? ' show' : ''
                      }`}
                      href="#process"
                      onClick={(e) => toggleMobileDropdown('process', e)}
                    >
                      Process
                    </a>
                    <ul
                      className={`dropdown-menu fade-up${
                        openMobileDropdown === 'process' ? ' show' : ''
                      }`}
                    >
                      <li>
                        <Link className="dropdown-item" to="/preparatory.php">
                          Preparatory
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/processing-stage.php">
                          Processing Stage
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/finishing-stage.php">
                          FINISHING STAGE
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="nav-item dropdown">
                    <a
                      className={`nav-link dropdown-toggle${
                        openMobileDropdown === 'products' ? ' show' : ''
                      }`}
                      href="#products"
                      onClick={(e) => toggleMobileDropdown('products', e)}
                    >
                      Products
                    </a>
                    <ul
                      className={`dropdown-menu fade-up${
                        openMobileDropdown === 'products' ? ' show' : ''
                      }`}
                    >
                      <li>
                        <Link className="dropdown-item" to="/cotton-melange-yarn.php">
                          Cotton Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/viscose-melange-yarn.php">
                          Viscose Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/polyester-melange-yarn.php">
                          Polyester Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/slub-melange-yarn.php">
                          Slub Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/neps-melange-yarn.php">
                          Neps Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/fancy-melange-yarn.php">
                          Fancy Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/grindle-melange-yarn.php">
                          Grindle Melange Yarn
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/cut-thread-melange-yarn.php">
                          Cut Thread Melange Yarn
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="nav-item">
                    <Link
                      className={`nav-link${
                        location.pathname === '/group-of-companies.php' ? ' active' : ''
                      }`}
                      to="/group-of-companies.php"
                    >
                      Companies
                    </Link>
                  </li>

                  <li className="nav-item dropdown">
                    <a
                      className={`nav-link dropdown-toggle${
                        openMobileDropdown === 'investors' ? ' show' : ''
                      }`}
                      href="#investors"
                      onClick={(e) => toggleMobileDropdown('investors', e)}
                    >
                      Investors
                    </a>
                    <ul
                      className={`dropdown-menu fade-up${
                        openMobileDropdown === 'investors' ? ' show' : ''
                      }`}
                    >
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/regulation-46-of-sebi-listing-regulations.php"
                        >
                          Regulatory Disclosures
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/investors.php">
                          Investors
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="nav-item">
                    <Link
                      className={`nav-link${
                        location.pathname === '/shades.php' ||
                        location.pathname === '/shade_inner.php'
                          ? ' active'
                          : ''
                      }`}
                      to="/shades.php"
                    >
                      shades
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link
                      className={`nav-link${
                        location.pathname === '/clients.php' ? ' active' : ''
                      }`}
                      to="/clients.php"
                    >
                      clients
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link
                      className={`nav-link${
                        location.pathname === '/contact.php' ? ' active' : ''
                      }`}
                      to="/contact.php"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
                <div className="header-nav-right"></div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {children}

      <footer className="footer-area">
        <div className="footer-widget">
          <div className="container">
            <div className="row footer-widget-wrapper pt-70 pb-70">
              <div className="col-md-6 col-lg-4">
                <div className="footer-widget-box about-us">
                  <h4 className="footer-widget-title">About Us</h4>
                  <p className="mb-20 text-justify">
                    X Company produces quality color melange yarn for hosiery, woven, and home
                    textile applications. We focus on consistent shade quality, flexible order
                    quantities, and reliable customer service.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-8">
                <div className="footer-widget-box">
                  <h4 className="footer-widget-title">Contact Us</h4>
                  <div className="row">
                    <div className="col-lg-6">
                      <p>
                        Reach out to our team for product inquiries, shade catalogs, and custom yarn
                        requirements.
                      </p>
                      <ul className="footer-contact">
                        <li>
                          <i className="far fa-map-marker-alt"></i>Company Address, India
                        </li>
                        <li>
                          <a href="tel:+910000000000">
                            <i className="far fa-phone"></i>+91 00000 00000
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="col-lg-6">
                      <ul className="footer-contact">
                        <li>
                          <a href="mailto:abcd@gmail.com">
                            <i className="far fa-envelope"></i>
                            <span>abcd@gmail.com</span>
                          </a>
                        </li>
                        <li>
                          <i className="far fa-clock"></i>Mon - Sat (10AM - 6.30PM)
                        </li>
                      </ul>
                      <ul className="footer-social">
                        <li>
                          <a
                            href="https://example.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Facebook"
                          >
                            <i className="fab fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://example.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram"
                          >
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://example.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="WhatsApp"
                          >
                            <i className="fab fa-whatsapp"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div className="copy-right-wrapper">
              <div className="row">
                <div className="col-lg-12" style={{ textAlign: 'center' }}>
                  <p className="copyright-text">
                    © Copyright <span id="date">{currentYear}</span>{' '}
                    <a href="#top" onClick={scrollToTop}>
                      {' '}
                      X Company{' '}
                    </a>{' '}
                    All Rights Reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <a
        href="#top"
        id="scroll-top"
        onClick={scrollToTop}
        style={{ display: showScrollTop ? 'block' : 'none' }}
      >
        <i className="far fa-long-arrow-up"></i>
      </a>
    </>
  );
};
