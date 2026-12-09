import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import investorsJson from '../data/investorsData.json';

interface FlipInfo {
  nameB64: string;
  pathB64: string;
  pdfUrl: string;
}

interface DocLink {
  label: string;
  flip: FlipInfo | null;
  rawHref: string;
}

interface AccordionNode {
  id: string;
  title: string;
  hasSearch: boolean;
  children: AccordionNode[];
  docs: DocLink[];
}

const investorsTree = investorsJson as AccordionNode[];

const AccordionBranch: React.FC<{
  node: AccordionNode;
  parentSearchTerm?: string;
}> = ({ node, parentSearchTerm = '' }) => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  if (
    parentSearchTerm &&
    !node.title.toLowerCase().includes(parentSearchTerm.toLowerCase())
  ) {
    return null;
  }

  return (
    <div className="accordion-item" id={node.id || undefined}>
      <h2 className="accordion-header">
        <button
          className={`accordion-button${open ? '' : ' collapsed'}`}
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {node.title}
        </button>
      </h2>
      <div className={`accordion-collapse collapse${open ? ' show' : ''}`}>
        {node.hasSearch && (
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Year"
            style={{
              marginLeft: '4%',
              marginTop: '10px',
              width: '90%',
              borderTop: '0px',
              borderLeft: 0,
              borderRight: 0,
            }}
          />
        )}
        <div className="accordion-body">
          {node.children.length > 0 && (
            <div className="accordion">
              {node.children.map((child, idx) => (
                <AccordionBranch
                  key={`${child.id || child.title}-${idx}`}
                  node={child}
                  parentSearchTerm={node.hasSearch ? searchTerm : ''}
                />
              ))}
            </div>
          )}

          {node.docs.length > 0 && (
            <div className="container-fluid">
              <div className="widget category">
                <div className="category-list">
                  {node.docs.map((doc, dIdx) => {
                    if (doc.flip) {
                      return (
                        <Link
                          key={dIdx}
                          to={`/flip?name=${encodeURIComponent(
                            doc.flip.nameB64
                          )}&path=${encodeURIComponent(doc.flip.pathB64)}`}
                          target="_blank"
                        >
                          <i className="far fa-file-pdf mr-10"></i>
                          {doc.label}
                        </Link>
                      );
                    }
                    return (
                      <a key={dIdx} href={doc.rawHref || '#'} target="_blank" rel="noreferrer">
                        <i className="far fa-file-pdf mr-10"></i>
                        {doc.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const InvestorsPage: React.FC = () => (
  <main className="main investors-page-scope">
    <Breadcrumb
      title="Investors"
      activeLabel="Investors"
      bgImage="/assets/img/breadcrumb/10.jpg"
    />
    <div className="about-area faq-area py-120">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="container">
              <div className="accordion" id="port-accordion">
                {investorsTree.map((node, idx) => (
                  <AccordionBranch key={node.id || idx} node={node} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
);
