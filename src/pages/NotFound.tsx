import { Link } from "react-router-dom";
import { ArrowLeft, Compass, Wrench, BookOpen, Mail } from "lucide-react";
import PageWrapper from "../components/PageWrapper";

export default function NotFound() {
  return (
    <PageWrapper
      title="Page Not Found | Sheun Hub"
      description="The page you requested could not be found on Sheun Hub."
      canonical="/404"
      noindex={true}
    >
      <section className="min-h-[75vh] pt-28 pb-24 flex items-center justify-center bg-white dark:bg-navy text-center px-6">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#6D28D9]/10 dark:bg-[#8B5CF6]/20 border border-[#6D28D9]/25 text-[#6D28D9] dark:text-[#C4B5FD]">
            <Compass className="w-10 h-10" />
          </div>

          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#6D28D9] dark:text-[#C4B5FD]">
              Error 404
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              This page could not be found
            </h1>
            <p className="text-base sm:text-lg text-[#475569] dark:text-white/75 leading-relaxed">
              The URL may have moved, been renamed, or no longer exists. Explore our main Shopify services and guides below.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-[#F1F5F9] dark:hover:bg-white/15 border border-[#E2E8F0] dark:border-white/15 text-[#0F172A] dark:text-white font-semibold text-sm transition-colors"
            >
              <Wrench className="w-4 h-4" />
              All Services
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-[#F1F5F9] dark:hover:bg-white/15 border border-[#E2E8F0] dark:border-white/15 text-[#0F172A] dark:text-white font-semibold text-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Shopify Blog
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-[#F1F5F9] dark:hover:bg-white/15 border border-[#E2E8F0] dark:border-white/15 text-[#0F172A] dark:text-white font-semibold text-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
