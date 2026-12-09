import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';

export const GroupOfCompaniesPage: React.FC = () => (
  <main className="main">
    <Breadcrumb
      title="Group Of Companies"
      activeLabel="group of companies"
      bgImage="/assets/img/breadcrumb/9.jpg"
    />
    <div className="about-area py-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <div className="site-heading text-center">
              <div className="mb-4">
                <span className="x-text-logo" style={{ fontSize: '28px' }}>
                  <span className="x-text-logo-mark">X</span>
                  <span>X Company Division</span>
                </span>
              </div>
              <p className="about-text text-center">
                X Company Division is a fictional placeholder subsidiary unit used for demonstration
                purposes, supporting textile spinning, yarn processing, and fabric development.
              </p>
              <a
                className="theme-btn mt-4"
                href="https://example.com"
                target="_blank"
                rel="noreferrer"
              >
                Visit Website <i className="far fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
);
