import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";
import { serviceCategories, individualServices, categoryOrder } from "../data/serviceArchitecture";

const primaryLinks = [
  { name: "Home", href: "/" },
  { name: "Shopify Migration", href: "/shopify-migration" },
  { name: "Case Studies", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const isDarkHeroRoute = (pathname: string) => {
  if (
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/shopify-migration" ||
    pathname.startsWith("/shopify-migration/") ||
    pathname === "/shopify-development" ||
    pathname === "/shopify-maintenance" ||
    pathname === "/shopify-optimization" ||
    pathname === "/marketing-retention" ||
    pathname === "/portfolio" ||
    pathname === "/about" ||
    pathname === "/shopify-seo-sprint" ||
    pathname === "/seo-sprint" ||
    pathname === "/shopify-store-audit" ||
    pathname === "/audit" ||
    pathname === "/blog/prepare-ecommerce-store-for-2027"
  ) {
    return false;
  }
  return true;
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownTimeoutRef = useRef<number | null>(null);
  const location = useLocation();

  const isDarkHero = isDarkHeroRoute(location.pathname);
  const isDarkBackground = !isScrolled && isDarkHero;

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const openDropdown = () => {
    if (dropdownTimeoutRef.current) {
      window.clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setIsServicesDropdownOpen(true);
  };

  const closeDropdownWithDelay = () => {
    if (dropdownTimeoutRef.current) {
      window.clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = window.setTimeout(() => {
      setIsServicesDropdownOpen(false);
    }, 150);
  };

  const isServicesActive =
    location.pathname === "/services" ||
    location.pathname.startsWith("/services/") ||
    location.pathname === "/shopify-development" ||
    location.pathname === "/shopify-maintenance" ||
    location.pathname === "/shopify-optimization" ||
    location.pathname === "/marketing-retention";

  return (
    <header>
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9] z-[100] shadow-[0_1px_10px_rgba(217,70,239,0.35)]" />

      <nav
        aria-label="Main navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-[var(--header-h)] flex items-center transition-colors duration-300",
          isScrolled
            ? "bg-white/95 dark:bg-navy/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border-b border-slate-200/80 dark:border-white/10"
            : isDarkHero
              ? "bg-navy/80 backdrop-blur-md border-b border-white/10"
              : "bg-white/90 dark:bg-navy/85 backdrop-blur-md border-b border-slate-200/60 dark:border-white/10"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-full">
          <div className="flex items-center gap-6 lg:gap-8 h-full">
            <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="Sheun Hub Home">
              <img
                src="/logo.webp"
                srcSet="/logo.webp 1x, /logo-2x.webp 2x"
                alt="Sheun Hub"
                width="112"
                height="112"
                loading="eager"
                fetchPriority="high"
                className="rounded-full object-cover shadow-lg border-2 border-[#D946EF]/30 group-hover:border-[#FF6B4A]/60 transition-all duration-300 h-10 w-10 md:h-11 md:w-11"
              />
              <span
                className={cn(
                  "font-extrabold text-base tracking-tight hidden sm:inline-block",
                  isDarkBackground ? "text-white" : "text-[#0F172A] dark:text-white"
                )}
              >
                Sheun Hub
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-5 xl:space-x-7">
              <Link
                to="/"
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.15em] transition-all relative",
                  location.pathname === "/"
                    ? isDarkBackground
                      ? "text-[#F0ABFC]"
                      : "text-[#A21CAF] dark:text-[#E879F9]"
                    : isDarkBackground
                      ? "text-white/95 hover:text-[#F0ABFC]"
                      : "text-[#0F172A] dark:text-white hover:text-[#A21CAF] dark:hover:text-[#E879F9]"
                )}
              >
                Home
              </Link>

              {/* Services Mega Dropdown */}
              <div
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdownWithDelay}
              >
                <div className="flex items-center gap-1">
                  <Link
                    to="/services"
                    className={cn(
                      "text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center gap-1 py-2",
                      isServicesActive
                        ? isDarkBackground
                          ? "text-[#F0ABFC]"
                          : "text-[#A21CAF] dark:text-[#E879F9]"
                        : isDarkBackground
                          ? "text-white/95 hover:text-[#F0ABFC]"
                          : "text-[#0F172A] dark:text-white hover:text-[#A21CAF] dark:hover:text-[#E879F9]"
                    )}
                  >
                    <span>Services</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                    aria-label="Toggle Services Menu"
                    aria-expanded={isServicesDropdownOpen}
                    className={cn(
                      "p-1 rounded transition-colors cursor-pointer",
                      isDarkBackground ? "text-white/85 hover:text-white" : "text-[#475569] dark:text-white/80 hover:text-[#A21CAF] dark:hover:text-[#E879F9]"
                    )}
                  >
                    <ChevronDown size={14} className={cn("transition-transform", isServicesDropdownOpen && "rotate-180")} />
                  </button>
                </div>

                <div
                  aria-hidden={!isServicesDropdownOpen}
                  className={cn(
                    "fixed left-1/2 -translate-x-1/2 top-[calc(var(--header-h)-4px)] w-[min(92vw,1060px)] bg-white dark:bg-[#0B132B] rounded-3xl shadow-2xl border border-[#E2E8F0] dark:border-white/15 p-6 z-50 transition-all duration-150",
                    isServicesDropdownOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto visible"
                      : "opacity-0 translate-y-2 pointer-events-none invisible"
                  )}
                >
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E8F0] dark:border-white/10">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                        Shopify Service Architecture
                      </p>
                      <p className="text-sm text-[#475569] dark:text-white/70">
                        Five specialized areas covering migration, development, maintenance, optimization, and retention.
                      </p>
                    </div>
                    <Link
                      to="/services"
                      tabIndex={isServicesDropdownOpen ? 0 : -1}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline shrink-0"
                    >
                      View All Categories <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {categoryOrder.map((catId) => {
                      const cat = serviceCategories[catId];
                      return (
                        <div
                          key={cat.id}
                          className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-2.5">
                            <Link
                              to={cat.path}
                              tabIndex={isServicesDropdownOpen ? 0 : -1}
                              className="block font-bold text-xs uppercase tracking-wider text-[#0F172A] dark:text-white hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors"
                            >
                              {cat.name}
                            </Link>
                            <ul className="space-y-1.5">
                              {cat.serviceIds.map((svcId) => {
                                const svc = individualServices[svcId];
                                if (!svc) return null;
                                return (
                                  <li key={svc.id}>
                                    <Link
                                      to={svc.path}
                                      tabIndex={isServicesDropdownOpen ? 0 : -1}
                                      className="text-xs text-[#475569] dark:text-white/70 hover:text-[#6D28D9] dark:hover:text-white transition-colors block py-0.5 leading-snug"
                                    >
                                      {svc.title}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                          <Link
                            to={cat.path}
                            tabIndex={isServicesDropdownOpen ? 0 : -1}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline pt-2 border-t border-[#E2E8F0] dark:border-white/10"
                          >
                            Category Overview <ArrowRight size={12} />
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {primaryLinks.slice(1).map((link) => {
                const isActive =
                  link.href === "/shopify-migration"
                    ? location.pathname === "/shopify-migration" || location.pathname.startsWith("/shopify-migration/")
                    : location.pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={cn(
                      "text-xs font-bold uppercase tracking-[0.15em] transition-all relative whitespace-nowrap",
                      isActive
                        ? isDarkBackground
                          ? "text-[#F0ABFC]"
                          : "text-[#A21CAF] dark:text-[#E879F9]"
                        : isDarkBackground
                          ? "text-white/95 hover:text-[#F0ABFC]"
                          : "text-[#0F172A] dark:text-white hover:text-[#A21CAF] dark:hover:text-[#E879F9]"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right CTA & Theme Toggle */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/apply"
              className={cn(
                "px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md whitespace-nowrap",
                isScrolled
                  ? "bg-[#6D28D9] text-white hover:bg-[#5B21B6]"
                  : "bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white hover:opacity-95 shadow-[0_4px_20px_rgba(162,28,175,0.28)]"
              )}
            >
              Request Quote
            </Link>
            <ThemeToggle isDarkBackground={isDarkBackground} />
          </div>

          {/* Mobile Toggle & Theme */}
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle isDarkBackground={isDarkBackground} />
            <button
              className={cn(
                "p-2.5 min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center transition-all duration-300",
                isDarkBackground
                  ? "text-white hover:bg-white/10"
                  : "text-[#0F172A] dark:text-white hover:bg-navy/5 dark:hover:bg-white/5"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X size={26} className={isDarkBackground ? "text-white" : "text-[#0F172A] dark:text-white"} />
              ) : (
                <div className="space-y-1.5 p-0.5">
                  <div className={cn("w-6 h-0.5 rounded-full", isDarkBackground ? "bg-white" : "bg-[#0F172A] dark:bg-white")} />
                  <div className={cn("w-7 h-0.5 rounded-full", isDarkBackground ? "bg-white" : "bg-[#0F172A] dark:bg-white")} />
                  <div className={cn("w-5 h-0.5 rounded-full", isDarkBackground ? "bg-white" : "bg-[#0F172A] dark:bg-white")} />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="absolute top-full left-0 right-0 bg-white dark:bg-navy border-b border-slate-200 dark:border-white/10 p-6 lg:hidden shadow-2xl max-h-[82vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-4">
                <Link
                  to="/"
                  className={cn(
                    "text-xl font-bold flex items-center justify-between py-2",
                    location.pathname === "/" ? "text-[#A21CAF] dark:text-[#E879F9]" : "text-[#0F172A] dark:text-white"
                  )}
                >
                  Home
                  <ChevronRight size={18} />
                </Link>

                <div className="border-y border-slate-200 dark:border-white/10 py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to="/services"
                      className={cn(
                        "text-xl font-bold py-2",
                        isServicesActive ? "text-[#A21CAF] dark:text-[#E879F9]" : "text-[#0F172A] dark:text-white"
                      )}
                    >
                      Services
                    </Link>
                    <button
                      type="button"
                      onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                      className="p-2 text-[#475569] dark:text-white/80"
                      aria-label="Expand service categories"
                    >
                      <ChevronDown size={20} className={cn("transition-transform", isMobileServicesOpen && "rotate-180")} />
                    </button>
                  </div>

                  {isMobileServicesOpen && (
                    <div className="pl-3 pt-2 pb-3 space-y-3">
                      {categoryOrder.map((catId) => {
                        const cat = serviceCategories[catId];
                        return (
                          <div key={cat.id} className="space-y-1">
                            <Link
                              to={cat.path}
                              className="block text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA]"
                            >
                              {cat.name}
                            </Link>
                            <div className="pl-2 space-y-1">
                              {cat.serviceIds.map((svcId) => {
                                const svc = individualServices[svcId];
                                if (!svc) return null;
                                return (
                                  <Link
                                    key={svc.id}
                                    to={svc.path}
                                    className="block text-xs text-[#475569] dark:text-white/75 py-0.5"
                                  >
                                    {svc.title}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {primaryLinks.slice(1).map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={cn(
                      "text-xl font-bold flex items-center justify-between py-2",
                      location.pathname === link.href ? "text-[#A21CAF] dark:text-[#E879F9]" : "text-[#0F172A] dark:text-white"
                    )}
                  >
                    {link.name}
                    <ChevronRight size={18} />
                  </Link>
                ))}

                <Link
                  to="/blog"
                  className={cn(
                    "text-xl font-bold flex items-center justify-between py-2",
                    location.pathname.startsWith("/blog") ? "text-[#A21CAF] dark:text-[#E879F9]" : "text-[#0F172A] dark:text-white"
                  )}
                >
                  Resources & Blog
                  <ChevronRight size={18} />
                </Link>

                <Link
                  to="/apply"
                  className="mt-2 w-full py-3.5 rounded-2xl bg-[#6D28D9] text-white font-bold text-center text-sm uppercase tracking-wider"
                >
                  Request a Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
