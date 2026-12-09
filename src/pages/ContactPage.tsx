import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [successOpen, setSuccessOpen] = useState(false);

  const handleSubmit = () => {
    if (name.trim() && email.trim() && subject.trim() && message.trim()) {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSuccessOpen(true);
    }
  };

  return (
    <main className="main">
      <Breadcrumb
        title="Contact Us"
        activeLabel="contact"
        bgImage="/assets/img/breadcrumb/12.jpg"
      />
      <div className="contact-area py-120">
        <div className="container">
          <div className="contact-wrapper">
            <div className="row">
              <div className="col-md-4">
                <div className="contact-content">
                  <div className="contact-info">
                    <div className="contact-info-icon">
                      <i className="fal fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-info-content">
                      <h5>Office Address</h5>
                      <p>Company Address, India</p>
                    </div>
                  </div>
                  <div className="contact-info">
                    <div className="contact-info-icon">
                      <i className="fal fa-phone"></i>
                    </div>
                    <div className="contact-info-content">
                      <h5>Call Us</h5>
                      <p>+91 00000 00000</p>
                    </div>
                  </div>
                  <div className="contact-info">
                    <div className="contact-info-icon">
                      <i className="fal fa-envelope"></i>
                    </div>
                    <div className="contact-info-content">
                      <h5>Email Us</h5>
                      <p>abcd@gmail.com</p>
                    </div>
                  </div>
                  <div className="contact-info">
                    <div className="contact-info-icon">
                      <i className="fal fa-clock"></i>
                    </div>
                    <div className="contact-info-content">
                      <h5>Office Open</h5>
                      <p>Mon - Sat (10AM - 6.30PM)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-8 align-self-center">
                <div className="contact-form">
                  <div className="contact-form-header">
                    <h2>Get In Touch</h2>
                    <p>
                      Leave your information here and get reply from our expert in 24 hours,
                      don’t hesitate to ask. We always here to assist you.
                    </p>
                  </div>
                  <form id="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-group">
                          <input
                            className="form-control"
                            id="name_value"
                            name="name"
                            placeholder="Your Name"
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <input
                            className="form-control"
                            id="email_value"
                            name="email"
                            placeholder="Your Email"
                            required
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <input
                        className="form-control"
                        id="subject_value"
                        name="subject"
                        placeholder="Your Subject"
                        required
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <textarea
                        className="form-control"
                        cols={30}
                        id="message_value"
                        name="message"
                        placeholder="Write Your Message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      ></textarea>
                    </div>
                    <button
                      className="theme-btn"
                      id="sent_button"
                      type="button"
                      onClick={handleSubmit}
                    >
                      Send Message <i className="far fa-long-arrow-right"></i>
                    </button>
                    <div className="col-md-12 mt-3">
                      <div className="form-messege text-success"></div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-map">
            <div className="contact-map-placeholder" role="region" aria-label="X Company Location Placeholder">
              <i className="far fa-map-marked-alt"></i>
              <h4>X Company Location</h4>
              <p className="mb-1">Company Address, India</p>
              <small className="text-muted">example.com — Placeholder map area (coordinates removed)</small>
            </div>
          </div>
        </div>
      </div>

      {successOpen && (
        <div
          className="modal fade show react-modal-show"
          id="success_modal"
          tabIndex={-1}
          role="dialog"
          onClick={() => setSuccessOpen(false)}
        >
          <div className="modal-dialog" role="document" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <button
                  type="button"
                  className="close"
                  aria-label="Close"
                  onClick={() => setSuccessOpen(false)}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="alert alert-success">
                  <p>Mail sent successfully</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
