import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function decodeBase64Safe(val: string | null): string {
  if (!val) return '';
  try {
    return atob(val);
  } catch {
    return '';
  }
}

export const FlipViewerPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const fileName = decodeBase64Safe(searchParams.get('name'));
  const filePath = decodeBase64Safe(searchParams.get('path'));
  const hasDocument = Boolean(fileName && filePath);
  const docUrl = hasDocument ? `https://example.com/documents/${fileName}` : '';

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#2c2f33',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          background: '#1c1e22',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #3c4046',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link to="/investors.php" className="btn btn-sm btn-outline-light">
            <i className="far fa-arrow-left"></i> Back to Investors
          </Link>
          <span className="x-text-logo x-text-logo--light">
            <span className="x-text-logo-mark">X</span>
            <span>X Company</span>
          </span>
          <span style={{ fontWeight: 600 }}>Investor Document Viewer</span>
        </div>
        {docUrl && (
          <a
            href={docUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
            style={{ background: '#8cbc43', color: '#fff' }}
          >
            <i className="fa fa-external-link-alt"></i> Placeholder Link
          </a>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '24px' }}>
        {hasDocument ? (
          <div
            style={{
              width: '100%',
              maxWidth: '900px',
              background: '#fff',
              color: '#1f2937',
              borderRadius: '8px',
              padding: '48px 32px',
              textAlign: 'center',
              alignSelf: 'center',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            }}
          >
            <i
              className="far fa-file-pdf"
              style={{ fontSize: '56px', color: '#8cbc43', marginBottom: '18px' }}
            ></i>
            <h3 style={{ marginBottom: '10px', color: '#111827' }}>
              X Company — Sample Document Preview
            </h3>
            <p style={{ color: '#4b5563', maxWidth: '520px', margin: '0 auto 20px' }}>
              Original company regulatory filings have been removed in this demonstration build.
              Placeholder reference: <code>{fileName}</code>
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/investors.php" className="theme-btn">
                Return to Investors
              </Link>
              <a
                href={docUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', padding: '10px 20px' }}
              >
                Open example.com
              </a>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '60px', textAlign: 'center' }}>
            <p>No document specified.</p>
            <Link to="/investors.php" className="theme-btn">
              Return to Investors
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
