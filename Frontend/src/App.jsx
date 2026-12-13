import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { LANDING_PAGE_ORDER, LANDING_REDIRECTS } from "./data/landingPages.data";
import Navbar from "./Components/common/Navbar";
import Footer from "./Components/common/Footer";
import ScrollToTop from "./Components/common/ScrollToTop";
import SmoothScroll from "./Components/common/SmoothScroll";
import WhatsAppFloat from "./Components/common/WhatsAppFloat";
import TermsAndConditions from "./Components/common/TermsAndConditions";
import PrivacyPolicy from "./Components/common/PrivacyPolicy";
import { Home, About, Portfolio, Insights, BlogDetail, Contact, Pricing, SeoServiceLanding, NotFound } from "./routes/pages";

const App = () => {
  // No intro loader (audit UI-03): every page is prerendered, so content is visible immediately.
  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <MotionConfig reducedMotion="user">
          <LazyMotion features={domAnimation}>
            <SmoothScroll>
              <Router>
                <ScrollToTop />
                <Navbar />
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
                  {Object.entries(LANDING_REDIRECTS).map(([from, to]) => (
                    <Route key={from} path={from} element={<Navigate to={to} replace />} />
                  ))}
                  {LANDING_PAGE_ORDER.map((path) => (
                    <Route key={path} path={path} element={<SeoServiceLanding />} />
                  ))}
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-and-condition" element={<TermsAndConditions />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
                <WhatsAppFloat />
              </Router>
            </SmoothScroll>
          </LazyMotion>
      </MotionConfig>
    </div>
  );
};

export default App;
