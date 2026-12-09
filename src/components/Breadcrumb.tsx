import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbProps {
  title: string;
  activeLabel: string;
  bgImage: string;
  variant1?: boolean;
  hideMenu?: boolean;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  title,
  activeLabel,
  bgImage,
  variant1 = false,
  hideMenu = false,
}) => {
  return (
    <div
      className={`site-breadcrumb${variant1 ? ' site-breadcrumb1' : ''}`}
      style={{ background: `url(${bgImage})` }}
    >
      <div className="container">
        {!hideMenu && (
          <>
            <h2 className="breadcrumb-title">{title}</h2>
            <ul className="breadcrumb-menu">
              <li>
                <Link to="/index.php">
                  <i className="far fa-home"></i> Home
                </Link>
              </li>
              <li className="active">{activeLabel}</li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
};
