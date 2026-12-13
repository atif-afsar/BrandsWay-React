import React, { useState, useSyncExternalStore, lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import { LANDING_PAGE_ORDER } from "./data/landingPages.data";
import Navbar from "./Components/common/Navbar";
import Footer from "./Components/common/Footer";
import BrandsWayLoader from "./Components/common/BrandsWayLoader";
import ScrollToTop from "./Components/common/ScrollToTop";
import SmoothScroll from "./Components/common/SmoothScroll";
import CoursesLaunchPopup from "./Components/common/CoursesLaunchPopup";
import TermsAndConditions from "./Components/common/TermsAndConditions";
import PrivacyPolicy from "./Components/common/PrivacyPolicy";
import { IS_PRERENDER, BOOTED_FROM_PRERENDER } from "./utils/prerender";
import { Home, About, Portfolio, Insights, BlogDetail, Contact, SeoServiceLanding, NotFound } from "./routes/pages";

const Assistant = lazy(() => import("./Components/AI/Assistant"));

const noopSubscribe = () => () => {};

const App = () => {
  // Prerendered HTML is already on screen, so the intro loader would only hide real content.
  const [loading, setLoading] = useState(!IS_PRERENDER && !BOOTED_FROM_PRERENDER);
  // Client-only extras: false while hydrating (matches the prerendered HTML), true right after.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const showClientExtras = hydrated && !IS_PRERENDER;

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <AnimatePresence mode="wait">
        {loading && <BrandsWayLoader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          {showClientExtras && <CoursesLaunchPopup />}
          <LazyMotion features={domAnimation}>
            {showClientExtras && (
              <Suspense fallback={null}>
                <Assistant />
              </Suspense>
            )}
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
                  {LANDING_PAGE_ORDER.map((path) => (
                    <Route key={path} path={path} element={<SeoServiceLanding />} />
                  ))}
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-and-condition" element={<TermsAndConditions />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                <Footer />
              </Router>
            </SmoothScroll>
          </LazyMotion>
        </>
      )}
    </div>
  );
};

export default App;
