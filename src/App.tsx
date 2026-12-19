/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToTopOnNavigation from "./components/ScrollToTopOnNavigation";
import FloatingCalendly from "./components/FloatingCalendly";
import FloatingChatbot from "./components/FloatingChatbot";
import DirectCallBookingModal from "./components/DirectCallBookingModal";
import GoogleAnalytics from "./components/GoogleAnalytics";
import ScrollProgress from "./components/motion/ScrollProgress";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Calculator from "./pages/Calculator";
import Apply from "./pages/Apply";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ShopifyMigration from "./pages/ShopifyMigration";
import CategoryOverview from "./pages/CategoryOverview";
import Seasonal2027Guide from "./pages/Seasonal2027Guide";
import Christmas2027 from "./pages/Christmas2027";
import BlogPost from "./pages/BlogPost";
import ShopifySeoSprint from "./pages/ShopifySeoSprint";
import ShopifyAudit from "./pages/ShopifyAudit";
import NotFound from "./pages/NotFound";

import AutomationHome from "./automation/pages/AutomationHome";
import AutomationServices from "./automation/pages/AutomationServices";
import AutomationServiceDetail from "./automation/pages/AutomationServiceDetail";
import AutomationSolutions from "./automation/pages/AutomationSolutions";
import AutomationIndustries from "./automation/pages/AutomationIndustries";
import AutomationCaseStudies from "./automation/pages/AutomationCaseStudies";
import AutomationAbout from "./automation/pages/AutomationAbout";
import AutomationFAQ from "./automation/pages/AutomationFAQ";
import AutomationContact from "./automation/pages/AutomationContact";
import AutomationPrivacyPolicy from "./automation/pages/AutomationPrivacyPolicy";
import AutomationTerms from "./automation/pages/AutomationTerms";
import AutomationThankYou from "./automation/pages/AutomationThankYou";
import AutomationNotFound from "./automation/pages/AutomationNotFound";

import AutomationNavbar from "./automation/components/AutomationNavbar";
import AutomationFooter from "./automation/components/AutomationFooter";

function AppRoutes() {
  return (
    <Routes>
      {/* Main Site Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/migration" element={<Navigate to="/shopify-migration" replace />} />
      <Route path="/services/:id" element={<ServiceDetail />} />
      <Route path="/shopify-migration" element={<ShopifyMigration />} />
      <Route path="/shopify-migration/woocommerce-to-shopify" element={<ServiceDetail serviceId="woocommerce-to-shopify" />} />
      <Route path="/shopify-migration/wix-to-shopify" element={<ServiceDetail serviceId="wix-to-shopify" />} />
      <Route path="/shopify-migration/wordpress-to-shopify" element={<ServiceDetail serviceId="wordpress-to-shopify" />} />
      <Route path="/shopify-migration/squarespace-to-shopify" element={<ServiceDetail serviceId="squarespace-to-shopify" />} />
      <Route path="/shopify-migration/etsy-to-shopify" element={<ServiceDetail serviceId="etsy-to-shopify" />} />
      <Route path="/shopify-migration/:slug" element={<ServiceDetail />} />
      <Route path="/shopify-development" element={<CategoryOverview categoryId="development" />} />
      <Route path="/shopify-maintenance" element={<CategoryOverview categoryId="maintenance" />} />
      <Route path="/shopify-optimization" element={<CategoryOverview categoryId="optimization" />} />
      <Route path="/marketing-retention" element={<CategoryOverview categoryId="marketing" />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/portfolio/hairburst_1" element={<Navigate to="/portfolio" replace />} />
      <Route path="/visualizer" element={<Navigate to="/portfolio" replace />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/prepare-ecommerce-store-for-2027" element={<Seasonal2027Guide />} />
      <Route path="/christmas-2027" element={<Christmas2027 />} />

      {/* Numeric blog URL redirects to canonical /blog/<slug> */}
      <Route path="/blog/1" element={<Navigate to="/blog/shopify-settings-guide" replace />} />
      <Route path="/blog/2" element={<Navigate to="/blog/shopify-speed-optimization" replace />} />
      <Route path="/blog/3" element={<Navigate to="/blog/best-dropshipping-apps" replace />} />
      <Route path="/blog/4" element={<Navigate to="/blog/fashion-dropshipping-guide" replace />} />
      <Route path="/blog/5" element={<Navigate to="/blog/woocommerce-to-shopify-migration" replace />} />
      <Route path="/blog/6" element={<Navigate to="/blog/shopify-seo-guide" replace />} />
      <Route path="/blog/7" element={<Navigate to="/blog/leveraging-shopify-markets" replace />} />
      <Route path="/blog/8" element={<Navigate to="/blog/shopify-not-converting" replace />} />

      <Route path="/blog/:id" element={<BlogPost />} />

      {/* Root-level duplicate blog URL redirects to canonical /blog/<slug> */}
      <Route path="/shopify-settings-guide" element={<Navigate to="/blog/shopify-settings-guide" replace />} />
      <Route path="/shopify-speed-optimization" element={<Navigate to="/blog/shopify-speed-optimization" replace />} />
      <Route path="/best-dropshipping-apps" element={<Navigate to="/blog/best-dropshipping-apps" replace />} />
      <Route path="/fashion-dropshipping-guide" element={<Navigate to="/blog/fashion-dropshipping-guide" replace />} />
      <Route path="/woocommerce-to-shopify-migration" element={<Navigate to="/blog/woocommerce-to-shopify-migration" replace />} />
      <Route path="/shopify-seo-guide" element={<Navigate to="/blog/shopify-seo-guide" replace />} />
      <Route path="/leveraging-shopify-markets" element={<Navigate to="/blog/leveraging-shopify-markets" replace />} />
      <Route path="/shopify-not-converting" element={<Navigate to="/blog/shopify-not-converting" replace />} />

      <Route path="/contact" element={<Contact />} />
      <Route path="/shopify-seo-sprint" element={<ShopifySeoSprint />} />
      <Route path="/seo-sprint" element={<Navigate to="/shopify-seo-sprint" replace />} />
      <Route path="/shopify-store-audit" element={<ShopifyAudit />} />
      <Route path="/audit" element={<Navigate to="/shopify-store-audit" replace />} />
      <Route path="/calculator" element={<Calculator />} />
      <Route path="/apply" element={<Apply />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />

      {/* Automation Section Routes */}
      <Route path="/automation" element={<AutomationHome />} />
      <Route path="/automation/services" element={<AutomationServices />} />
      <Route path="/automation/services/:slug" element={<AutomationServiceDetail />} />
      <Route path="/automation/solutions" element={<AutomationSolutions />} />
      <Route path="/automation/industries" element={<AutomationIndustries />} />
      <Route path="/automation/case-studies" element={<AutomationCaseStudies />} />
      <Route path="/automation/about" element={<AutomationAbout />} />
      <Route path="/automation/faq" element={<AutomationFAQ />} />
      <Route path="/automation/contact" element={<AutomationContact />} />
      <Route path="/automation/privacy-policy" element={<AutomationPrivacyPolicy />} />
      <Route path="/automation/terms" element={<AutomationTerms />} />
      <Route path="/automation/thank-you" element={<AutomationThankYou />} />

      {/* Legacy Automation Service Route Aliases */}
      <Route path="/automation/services/workflow" element={<Navigate to="/automation/services/ai-workflow-automation" replace />} />
      <Route path="/automation/services/gohighlevel" element={<Navigate to="/automation/services/gohighlevel-crm" replace />} />
      <Route path="/automation/services/chatbot" element={<Navigate to="/automation/services/ai-chatbots" replace />} />
      <Route path="/automation/services/voice" element={<Navigate to="/automation/services/ai-voice-agents" replace />} />
      <Route path="/automation/services/business-process" element={<Navigate to="/automation/services/business-process-automation" replace />} />
      <Route path="/automation/services/crm-migration" element={<Navigate to="/automation/services/crm-integration" replace />} />
      <Route path="/automation/services/email-marketing" element={<Navigate to="/automation/services/email-marketing-automation" replace />} />
      <Route path="/automation/services/api" element={<Navigate to="/automation/services/custom-api-n8n-zapier" replace />} />
      <Route path="/automation/*" element={<AutomationNotFound />} />

      {/* Main Site Catch-All 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function Layout() {
  const location = useLocation();
  const isAutomation = location.pathname.startsWith('/automation');

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-navy text-[#0F172A] dark:text-white transition-colors duration-300">
      <ScrollProgress />
      {isAutomation ? <AutomationNavbar /> : <Navbar />}
      <main id="main-content" className="flex-grow pt-[var(--header-h)] pb-[88px] md:pb-0">
        <AppRoutes />
      </main>
      {isAutomation ? <AutomationFooter /> : <Footer />}
      <FloatingCalendly />
      <DirectCallBookingModal />
      <FloatingChatbot />
      <ScrollToTop />
    </div>
  );
}

export function AppContent() {
  return (
    <>
      <GoogleAnalytics />
      <ScrollToTopOnNavigation />
      <Layout />
    </>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <Router>
        <AppContent />
      </Router>
    </LazyMotion>
  );
}
