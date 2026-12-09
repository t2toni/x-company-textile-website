import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import {
  ChairmanPage,
  CompanyHighlightsPage,
  CompanyInBriefPage,
  FinishingStagePage,
  JoinMdConveysPage,
  MdSaysPage,
  PreparatoryPage,
  ProcessingStagePage,
} from './pages/AboutAndProcessPages';
import { CertificationsPage } from './pages/CertificationsPage';
import { ProductPage } from './pages/ProductPage';
import { GroupOfCompaniesPage } from './pages/GroupOfCompaniesPage';
import { Regulation46Page } from './pages/Regulation46Page';
import { InvestorsPage } from './pages/InvestorsPage';
import { ShadesPage } from './pages/ShadesPage';
import { ShadeInnerPage } from './pages/ShadeInnerPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { FlipViewerPage } from './pages/FlipViewerPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/flip" element={<FlipViewerPage />} />
        <Route path="/flip/" element={<FlipViewerPage />} />
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/index.php" element={<HomePage />} />
                <Route path="/company-in-breif.php" element={<CompanyInBriefPage />} />
                <Route path="/chairman.php" element={<ChairmanPage />} />
                <Route path="/md-says.php" element={<MdSaysPage />} />
                <Route path="/join-md-convays.php" element={<JoinMdConveysPage />} />
                <Route path="/company-highlight.php" element={<CompanyHighlightsPage />} />
                <Route path="/certifications.php" element={<CertificationsPage />} />
                <Route path="/preparatory.php" element={<PreparatoryPage />} />
                <Route path="/processing-stage.php" element={<ProcessingStagePage />} />
                <Route path="/finishing-stage.php" element={<FinishingStagePage />} />
                <Route
                  path="/cotton-melange-yarn.php"
                  element={<ProductPage slug="cotton-melange-yarn.php" />}
                />
                <Route
                  path="/viscose-melange-yarn.php"
                  element={<ProductPage slug="viscose-melange-yarn.php" />}
                />
                <Route
                  path="/polyester-melange-yarn.php"
                  element={<ProductPage slug="polyester-melange-yarn.php" />}
                />
                <Route
                  path="/slub-melange-yarn.php"
                  element={<ProductPage slug="slub-melange-yarn.php" />}
                />
                <Route
                  path="/neps-melange-yarn.php"
                  element={<ProductPage slug="neps-melange-yarn.php" />}
                />
                <Route
                  path="/fancy-melange-yarn.php"
                  element={<ProductPage slug="fancy-melange-yarn.php" />}
                />
                <Route
                  path="/grindle-melange-yarn.php"
                  element={<ProductPage slug="grindle-melange-yarn.php" />}
                />
                <Route
                  path="/cut-thread-melange-yarn.php"
                  element={<ProductPage slug="cut-thread-melange-yarn.php" />}
                />
                <Route path="/group-of-companies.php" element={<GroupOfCompaniesPage />} />
                <Route
                  path="/regulation-46-of-sebi-listing-regulations.php"
                  element={<Regulation46Page />}
                />
                <Route path="/investors.php" element={<InvestorsPage />} />
                <Route path="/shades.php" element={<ShadesPage />} />
                <Route path="/shade_inner.php" element={<ShadeInnerPage />} />
                <Route path="/clients.php" element={<ClientsPage />} />
                <Route path="/contact.php" element={<ContactPage />} />
                <Route path="/about.php" element={<AboutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
