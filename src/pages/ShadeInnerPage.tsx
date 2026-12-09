import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { PartnerSlider } from '../components/PartnerSlider';
import shadesJson from '../data/shadesData.json';
import fancySliderJson from '../data/fancySlider.json';
import type { ShadeItem } from './ShadesPage';

const dataset = shadesJson as { shades: ShadeItem[] };
const fancyItems = fancySliderJson as Array<{ src: string; tooltip: string }>;

export const ShadeInnerPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const idParam = Number(searchParams.get('id') || '1');
  const shade =
    dataset.shades.find((s) => s.id === idParam) || dataset.shades[0];

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [weight, setWeight] = useState('');
  const [thickness, setThickness] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleQuoteSubmit = () => {
    const nextErr: { name?: string; phone?: string; email?: string } = {};
    if (!name.trim()) nextErr.name = 'Name is required';
    if (!phone.trim() || phone.trim().length < 10)
      nextErr.phone = 'Valid 10-digit phone number is required';
    if (!email.trim() || !email.includes('@')) nextErr.email = 'Valid email is required';
    setErrors(nextErr);
    if (Object.keys(nextErr).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <main className="main">
      <Breadcrumb
        title=""
        activeLabel="shades"
        bgImage="/assets/img/breadcrumb/13.jpg"
        variant1
      />

      <div className="about-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="about-left">
                <div className="about-img">
                  <img
                    alt={shade.title}
                    className="about-img-1"
                    src={shade.detailImg || shade.cardImg}
                    style={{ width: '60%' }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', marginTop: '10px' }}>
                <div style={{ padding: '10px' }}>
                  <button
                    className="btn btn-primary"
                    id="get_quete"
                    style={{ width: '169px', color: 'black', background: 'white' }}
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                      setQuoteOpen(true);
                    }}
                  >
                    Get A Quote
                  </button>
                </div>
                <div style={{ padding: '10px' }}>
                  <Link to="/shades.php">
                    <button
                      id="cancel"
                      name="cancel"
                      style={{
                        userSelect: 'auto',
                        color: 'white',
                        background: 'black',
                        width: '170px',
                      }}
                      type="button"
                    >
                      Back
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-right">
                <div className="site-heading mb-3">
                  <h2 className="site-title">
                    <span>{shade.title}</span>
                  </h2>
                </div>
                <p>product Details</p>
                <p>Blend Shade :{shade.blendShade}</p>
                <p>Color Group :{shade.colorGroup}</p>
                <p>Fancy Shade :{shade.fancyShade}</p>
                <p className="about-text"></p>
                {shade.descriptions.length > 0 ? (
                  shade.descriptions.map((d, i) => <p key={i}>{d}</p>)
                ) : (
                  <>
                    <p>
                      We provide best quality Melange Yarn to our domestic and international
                      clients. Used for knitting and weaving purposes, viscose melange is avaliable
                      in different counts. Viscose Melange Yarn is skin friendly and is offered in
                      multitude of colors.
                    </p>
                    <p>
                      We provide best quality Melange Yarn to our domestic and international
                      clients. Used for knitting and weaving purposes, viscose melange is avaliable
                      in different counts. Viscose Melange Yarn is skin friendly and is offered in
                      multitude of colors.
                    </p>
                    <p>
                      We provide best quality Melange Yarn to our domestic and international
                      clients. Used for knitting and weaving purposes, viscose melange is avaliable
                      in different counts. Viscose Melange Yarn is skin friendly and is offered in
                      multitude of colors.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PartnerSlider
        items={fancyItems.map((f) => ({ src: f.src, alt: f.tooltip, tooltip: f.tooltip }))}
      />

      {quoteOpen && (
        <div
          className="modal react-modal-show"
          id="myModal_quotes"
          onClick={() => setQuoteOpen(false)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="modal-header">
                  <h4 className="modal-title">Quote Here!</h4>
                  <button
                    className="close data_dismiss"
                    type="button"
                    onClick={() => setQuoteOpen(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="modal-body" id="form-print">
                  <p className="condition">
                    * Fill out the form below to send me a message and we will try to get back to
                    you as soon as possible.
                  </p>
                  <div className="form-group">
                    <label>
                      Name <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      className="form-control"
                      id="name"
                      maxLength={50}
                      name="name"
                      placeholder="Enter Your Name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && (
                      <span className="error1" style={{ color: 'red' }}>
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label>
                      Phone Number <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      className="form-control"
                      id="phone_no"
                      maxLength={10}
                      minLength={10}
                      name="phone_no"
                      placeholder="Enter Your Phone Number"
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    />
                    {errors.phone && (
                      <span className="error2" style={{ color: 'red' }}>
                        {errors.phone}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label>
                      Email Address <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      className="form-control"
                      id="email"
                      maxLength={50}
                      name="email"
                      placeholder="Enter Your Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && (
                      <span className="error3" style={{ color: 'red' }}>
                        {errors.email}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label>Weight</label>
                    <input
                      className="form-control"
                      id="weight"
                      maxLength={5}
                      name="weight"
                      placeholder="Enter weight in kg"
                      type="text"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Thickness</label>
                    <input
                      className="form-control"
                      id="thickness"
                      maxLength={5}
                      name="thickness"
                      placeholder="Enter Thickness"
                      type="text"
                      value={thickness}
                      onChange={(e) => setThickness(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Company Name</label>
                    <input
                      className="form-control"
                      id="company_name"
                      maxLength={200}
                      name="company_name"
                      placeholder="Enter Your Company Name"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Company Address</label>
                    <input
                      className="form-control"
                      id="company_address"
                      maxLength={500}
                      name="company_address"
                      placeholder="Enter Your Company Address"
                      type="text"
                      value={companyAddress}
                      onChange={(e) => setCompanyAddress(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      className="form-control"
                      id="message"
                      maxLength={1500}
                      name="message"
                      placeholder="Enter Your Message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>
                  {submitted && (
                    <div className="alert alert-success mt-3">
                      Quote request for shade <strong>{shade.title}</strong> submitted!
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <input
                    className="btn btn-default data_dismiss"
                    type="button"
                    value="close"
                    onClick={() => setQuoteOpen(false)}
                  />
                  <input
                    className="btn btn-primary"
                    type="button"
                    value="submit"
                    onClick={handleQuoteSubmit}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
