import { Link } from "react-router-dom";
import { ShieldCheck, Code2, RefreshCw } from "lucide-react";
import ConfigChecker from "./ConfigChecker";
import { GmailIcon, LinkedInIcon, UpworkIcon } from "./icons/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-navy-gradient text-white pt-24 pb-12 border-t border-white/5 relative">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />

      <div className="container mx-auto px-6">
        <div className="hidden">
          <ConfigChecker />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Company Positioning */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Sheun Hub Home">
              <img
                src="/logo.webp"
                srcSet="/logo.webp 1x, /logo-2x.webp 2x"
                alt="Sheun Hub"
                width="112"
                height="112"
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover border border-white/15 shadow-lg"
              />
              <span className="text-2xl font-extrabold tracking-tight text-white">Sheun Hub</span>
            </Link>
            <p className="text-white/75 text-base leading-relaxed max-w-md">
              Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical problems, and improve store performance.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="px-5 py-2.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Request Quote
              </Link>
              <Link
                to="/shopify-migration"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Migration Hub
              </Link>
            </div>
          </div>

          {/* Core Categories */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75 mb-6">Service Categories</p>
            <ul className="space-y-3.5 text-sm font-medium">
              <li><Link to="/shopify-migration" className="text-white/90 hover:text-[#A78BFA] transition-colors">Shopify Migration</Link></li>
              <li><Link to="/shopify-development" className="text-white/85 hover:text-[#A78BFA] transition-colors">Shopify Store Development</Link></li>
              <li><Link to="/shopify-maintenance" className="text-white/85 hover:text-[#A78BFA] transition-colors">Maintenance & Support</Link></li>
              <li><Link to="/shopify-optimization" className="text-white/85 hover:text-[#A78BFA] transition-colors">SEO & Store Optimization</Link></li>
              <li><Link to="/marketing-retention" className="text-white/85 hover:text-[#A78BFA] transition-colors">Marketing & Retention</Link></li>
              <li><Link to="/services" className="text-[#F0ABFC] hover:text-white transition-colors font-semibold">All Services Overview</Link></li>
            </ul>
          </div>

          {/* Migration & Offers */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75 mb-6">Migration & Audits</p>
            <ul className="space-y-3.5 text-sm font-medium">
              <li><Link to="/shopify-migration/woocommerce-to-shopify" className="text-white/85 hover:text-[#A78BFA] transition-colors">WooCommerce to Shopify</Link></li>
              <li><Link to="/shopify-migration/wix-to-shopify" className="text-white/85 hover:text-[#A78BFA] transition-colors">Wix to Shopify</Link></li>
              <li><Link to="/shopify-migration/wordpress-to-shopify" className="text-white/85 hover:text-[#A78BFA] transition-colors">WordPress to Shopify</Link></li>
              <li><Link to="/shopify-migration/squarespace-to-shopify" className="text-white/85 hover:text-[#A78BFA] transition-colors">Squarespace to Shopify</Link></li>
              <li><Link to="/shopify-migration/etsy-to-shopify" className="text-white/85 hover:text-[#A78BFA] transition-colors">Etsy to Shopify</Link></li>
              <li><Link to="/shopify-seo-sprint" className="text-white/85 hover:text-[#A78BFA] transition-colors">48-Hr SEO Sprint</Link></li>
              <li><Link to="/shopify-store-audit" className="text-white/85 hover:text-[#A78BFA] transition-colors">Shopify Store Audit</Link></li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/75 mb-6">Company & Contact</p>
            <ul className="space-y-3.5 text-sm font-medium mb-6">
              <li><Link to="/portfolio" className="text-white/85 hover:text-[#A78BFA] transition-colors">Case Studies & Work</Link></li>
              <li><Link to="/about" className="text-white/85 hover:text-[#A78BFA] transition-colors">About Sheun Hub</Link></li>
              <li><Link to="/blog" className="text-white/85 hover:text-[#A78BFA] transition-colors">Shopify Blog</Link></li>
              <li><Link to="/blog/prepare-ecommerce-store-for-2027" className="text-[#FF8A70] hover:text-white transition-colors">Prepare Store for 2027</Link></li>
              <li><Link to="/contact" className="text-white/85 hover:text-[#A78BFA] transition-colors">Contact</Link></li>
            </ul>
            <div className="space-y-2.5 text-sm">
              <a href="mailto:sheunhost@gmail.com" className="text-white/85 hover:text-[#A78BFA] transition-colors flex items-center gap-2.5">
                <GmailIcon className="w-4 h-4 text-[#FCA5A5]" /> sheunhost@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/sheun-hub-26b876321" target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-[#A78BFA] transition-colors flex items-center gap-2.5">
                <LinkedInIcon className="w-4 h-4 text-[#7DD3FC]" /> LinkedIn
              </a>
              <a href="https://www.upwork.com/freelancers/~017eb19011cd354946" target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-[#A78BFA] transition-colors flex items-center gap-2.5">
                <UpworkIcon className="w-4 h-4 text-[#4ADE80]" /> Upwork
              </a>
            </div>
          </div>
        </div>

        {/* Technical Standards Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 py-8 px-6 border-y border-white/10 bg-white/[0.02] rounded-3xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 text-[#A78BFA] border border-white/10 shrink-0">
              <RefreshCw size={22} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Structured Migration Workflow</p>
              <p className="text-white/60 text-xs">301 redirect planning & data validation</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 text-[#A78BFA] border border-white/10 shrink-0">
              <Code2 size={22} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Clean Liquid Architecture</p>
              <p className="text-white/60 text-xs">Staging-tested Online Store 2.0 updates</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 text-[#A78BFA] border border-white/10 shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">Direct Technical Communication</p>
              <p className="text-white/60 text-xs">Serving US, UK, Canada, Australia & EU</p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/75 font-medium text-center md:text-left">
            © 2026 Sheun Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs font-medium text-white/80">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/automation" className="hover:text-white transition-colors">Automation Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
