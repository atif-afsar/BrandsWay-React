import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ALL_LANDING_PATHS, LANDING_REDIRECTS } from "./data/landingPages.data";
import Navbar from "./Components/common/Navbar";
import Footer from "./Components/common/Footer";
import ScrollToTop from "./Components/common/ScrollToTop";
import SmoothScroll from "./Components/common/SmoothScroll";
import WhatsAppFloat from "./Components/common/WhatsAppFloat";
import MobileActionBar from "./Components/common/MobileActionBar";
import { RevealObserver, PageShell } from "./ui/motion";
import TermsAndConditions from "./Components/common/TermsAndConditions";
import PrivacyPolicy from "./Components/common/PrivacyPolicy";
import { Home, About, Portfolio, Insights, BlogDetail, Contact, Pricing, SeoServiceLanding, Services, ServicePage, NotFound } from "./routes/pages";
import { GLOBAL_SERVICE_PATHS } from "./data/globalServices";

const App = () => {
  // The intro loader lives in index.html (outside React) and shows on every full page load; content is prerendered underneath it.
  return (
    <div className="bg-paper min-h-screen">
      <MotionConfig reducedMotion="user">
          <LazyMotion features={domAnimation}>
            <SmoothScroll>
              <Router>
                <ScrollToTop />
                <Navbar />
                <RevealObserver />
                <PageShell>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/home" element={<Navigate to="/" replace />} />
                  <Route path="/about-us" element={<About />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/our-work" element={<Navigate to="/portfolio" replace />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/blog/:slug" element={<BlogDetail />} />
                  <Route path="/contact-us" element={<Contact />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/services" element={<Services />} />
                  {GLOBAL_SERVICE_PATHS.map((path) => (
                    <Route key={path} path={path} element={<ServicePage />} />
                  ))}
                  {Object.entries(LANDING_REDIRECTS).map(([from, to]) => (
                    <Route key={from} path={from} element={<Navigate to={to} replace />} />
                  ))}
                  {ALL_LANDING_PATHS.map((path) => (
                    <Route key={path} path={path} element={<SeoServiceLanding />} />
                  ))}
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-and-condition" element={<TermsAndConditions />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                </PageShell>
                <Footer />
                <WhatsAppFloat />
                <MobileActionBar />
              </Router>
            </SmoothScroll>
          </LazyMotion>
      </MotionConfig>
    </div>
  );
};

export default App;
