import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import regulation46Rows from '../data/regulation46Data.json';

interface Reg46Row {
  sno: string;
  particular: string;
  linkText: string;
  href: string | null;
}

const rows = regulation46Rows as Reg46Row[];

export const Regulation46Page: React.FC = () => {
  const renderCell = (row: Reg46Row) => {
    if (!row.href) {
      return row.linkText;
    }
    if (row.href.includes('company-in-breif.php')) {
      return <Link to="/company-in-breif.php">{row.linkText}</Link>;
    }
    if (row.href.startsWith('/flip')) {
      return <Link to={row.href}>{row.linkText}</Link>;
    }
    return (
      <a href={row.href} target="_blank" rel="noreferrer">
        {row.linkText}
      </a>
    );
  };

  return (
    <main className="main">
      <Breadcrumb
        title="Details as per Regulation 46 Listing Disclosures"
        activeLabel="Investors"
        bgImage="/assets/img/breadcrumb/1.jpg"
      />
      <div className="about-area py-120">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover table-condensed">
                  <thead>
                    <tr>
                      <th>S.No.</th>
                      <th>Details as per Regulation 46 Listing Disclosures</th>
                      <th>Weblink / Location in website</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.sno}</td>
                        <td>{row.particular}</td>
                        <td>{renderCell(row)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
