import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import productsDataJson from '../data/productsData.json';

interface ProductItem {
  img: string;
  title: string;
  metas: string[];
}

interface ProductCategory {
  title: string;
  items: ProductItem[];
}

const productsData = productsDataJson as Record<string, ProductCategory>;

const PRODUCT_SIDEBAR_LINKS = [
  { slug: 'cotton-melange-yarn.php', label: 'Cotton Melange Yarn' },
  { slug: 'viscose-melange-yarn.php', label: 'Viscose Melange Yarn' },
  { slug: 'polyester-melange-yarn.php', label: 'Polyester Melange Yarn' },
  { slug: 'slub-melange-yarn.php', label: 'Slub Melange Yarn' },
  { slug: 'neps-melange-yarn.php', label: 'Neps Melange Yarn' },
  { slug: 'fancy-melange-yarn.php', label: 'Fancy Melange Yarn' },
  { slug: 'grindle-melange-yarn.php', label: 'Grindle Melange Yarn' },
  { slug: 'cut-thread-melange-yarn.php', label: 'Cut Thread Melange Yarn' },
];

interface ProductPageProps {
  slug: string;
}

export const ProductPage: React.FC<ProductPageProps> = ({ slug }) => {
  const category = productsData[slug] || productsData['cotton-melange-yarn.php'];
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const [cbPhone, setCbPhone] = useState('');
  const [cbDone, setCbDone] = useState(false);

  const [enqDesc, setEnqDesc] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqDone, setEnqDone] = useState(false);

  const openCallback = (title: string, e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedProduct(title);
    setCbDone(false);
    setCallbackModalOpen(true);
  };

  const openEnquiry = (title: string, e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedProduct(title);
    setEnqDesc(title ? `Product: ${title}\n` : '');
    setEnqDone(false);
    setEnquiryModalOpen(true);
  };

  return (
    <main className="main product-page-scope">
      <Breadcrumb
        title={category.title}
        activeLabel="Products"
        bgImage="/assets/img/breadcrumb/8.jpg"
      />
      <div className="service-single-area py-120">
        <div className="container">
          <div className="service-single-wrapper">
            <div className="row">
              <div className="col-xl-4 col-lg-4 order-md-2 order-lg-1">
                <div className="service-sidebar">
                  <div className="widget category">
                    <h4 className="widget-title">All Products</h4>
                    <div className="category-list">
                      {PRODUCT_SIDEBAR_LINKS.map((link) => (
                        <Link
                          key={link.slug}
                          to={`/${link.slug}`}
                          className={link.slug === slug ? 'active' : undefined}
                        >
                          <i className="far fa-angle-double-right"></i>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-8 col-lg-8 order-md-1 order-lg-2">
                <div className="container">
                  <div className="row">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="col-xl-6 col-lg-12 col-md-6 col-sm-12">
                        <div className="blog-item">
                          <div className="blog-item-img team-item mb-0">
                            <img alt="Thumb" className="img-fluid" src={item.img} />
                            <div className="py-0 team-social">
                              <a href="#callback" onClick={(e) => openCallback(item.title, e)}>
                                Request To Call Back
                              </a>
                            </div>
                          </div>
                          <div className="blog-item-info">
                            <div className="blog-item-meta">
                              <ul className="d-flex justify-content-between">
                                {item.metas.map((metaHtml, mIdx) => (
                                  <li
                                    key={mIdx}
                                    dangerouslySetInnerHTML={{ __html: metaHtml }}
                                  />
                                ))}
                              </ul>
                            </div>
                            <h4 className="blog-title">
                              <a href="#enquiry" onClick={(e) => openEnquiry(item.title, e)}>
                                {item.title}
                              </a>
                            </h4>
                            <a
                              className="theme-btn"
                              href="#enquiry"
                              onClick={(e) => openEnquiry(item.title, e)}
                            >
                              Send Enquiry
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Request To Call Back Modal (#myModal) */}
      {callbackModalOpen && (
        <div
          className="modal react-modal-show"
          id="myModal"
          onClick={() => setCallbackModalOpen(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-body px-5 py-5">
                <div className="container-fluid">
                  <div className="row justify-content-end">
                    <button
                      className="btn-close"
                      type="button"
                      onClick={() => setCallbackModalOpen(false)}
                    ></button>
                  </div>
                  <div className="row mb-4">
                    <p className="fs-3 text-center">
                      Add a mobile number to receive call from{' '}
                      <b>&quot;X Company&quot;</b>
                    </p>
                    {selectedProduct && (
                      <p className="text-center text-muted mb-0">{selectedProduct}</p>
                    )}
                  </div>
                  <div className="row mb-4">
                    <input
                      className="form-control"
                      id="phone"
                      name="phone"
                      placeholder="Enter Phone"
                      type="text"
                      value={cbPhone}
                      onChange={(e) => setCbPhone(e.target.value)}
                    />
                  </div>
                  {cbDone && (
                    <div className="alert alert-success mb-3">
                      Callback request received. Our team will reach out shortly.
                    </div>
                  )}
                  <div className="row">
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        if (cbPhone.trim()) {
                          setCbDone(true);
                          setCbPhone('');
                        }
                      }}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Send Enquiry Modal (#myModal2) */}
      {enquiryModalOpen && (
        <div
          className="modal react-modal-show"
          id="myModal2"
          onClick={() => setEnquiryModalOpen(false)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-body px-5 py-5">
                <div className="container-fluid">
                  <div className="row justify-content-end">
                    <button
                      className="btn-close"
                      type="button"
                      onClick={() => setEnquiryModalOpen(false)}
                    ></button>
                  </div>
                  <div className="row mb-4">
                    <h3 className="fs-3 text-start">Enter Buying Requirement Details</h3>
                  </div>
                  <div className="row mb-4">
                    <div className="col-12 mb-4">
                      <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        placeholder="* To get accurate quotes. Please include product name, order quantity, usage, special requests if any in your inquiry."
                        rows={4}
                        style={{ resize: 'none' }}
                        value={enqDesc}
                        onChange={(e) => setEnqDesc(e.target.value)}
                      ></textarea>
                    </div>
                    <div className="col-lg-6">
                      <input
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="Enter Email"
                        type="text"
                        value={enqEmail}
                        onChange={(e) => setEnqEmail(e.target.value)}
                      />
                    </div>
                    <div className="col-lg-6">
                      <input
                        className="form-control"
                        id="enq_phone"
                        name="phone"
                        placeholder="Enter Phone"
                        type="text"
                        value={enqPhone}
                        onChange={(e) => setEnqPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  {enqDone && (
                    <div className="alert alert-success mb-3">
                      Enquiry submitted successfully.
                    </div>
                  )}
                  <div className="row">
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        if (enqDesc.trim() || enqEmail.trim() || enqPhone.trim()) {
                          setEnqDone(true);
                          setEnqEmail('');
                          setEnqPhone('');
                        }
                      }}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
