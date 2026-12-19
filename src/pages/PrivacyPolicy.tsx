import PageWrapper from "../components/PageWrapper";
import { Link } from "react-router-dom";
import { Shield, Lock, Eye  } from "lucide-react";
import Reveal from "../components/motion/Reveal";

export default function PrivacyPolicy() {
  return (
    <PageWrapper
      title="Privacy Policy | Sheun Hub"
      description="Read the Privacy Policy for Sheun Hub to understand how we collect, use, and protect your personal information and data during our Shopify development and SEO services."
      canonical="/privacy-policy"
    >
      <section className="page-hero-padding pb-16 md:pb-24 bg-navy relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
              Privacy <span className="italic font-serif font-light text-white/75">Policy</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed">
              Effective Date: April 2026. Your privacy is a priority at Sheun Hub.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-navy">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 max-w-6xl mx-auto">
            <div className="md:col-span-4 space-y-8">
              <div className="bg-light dark:bg-white/5 p-8 rounded-2xl sticky top-32 border border-transparent dark:border-white/10">
                <h3 className="text-xl font-bold text-navy dark:text-white mb-6">Quick Links</h3>
                <ul className="space-y-4">
                  <li><a href="#collection" className="text-[#334155] dark:text-white/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] font-medium transition-colors">Information Collection</a></li>
                  <li><a href="#usage" className="text-[#334155] dark:text-white/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] font-medium transition-colors">How We Use It</a></li>
                  <li><a href="#sharing" className="text-[#334155] dark:text-white/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] font-medium transition-colors">Information Sharing</a></li>
                  <li><a href="#security" className="text-[#334155] dark:text-white/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] font-medium transition-colors">Data Security</a></li>
                  <li><a href="#contact" className="text-[#334155] dark:text-white/75 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] font-medium transition-colors">Contact Us</a></li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-8 space-y-16 text-navy/80 dark:text-white/80">
              <Reveal>
                <div className="space-y-6" id="collection">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-light dark:bg-white/10 rounded-2xl flex items-center justify-center text-navy dark:text-white">
                      <Eye size={24} />
                    </div>
                    <h2 className="text-3xl font-bold text-navy dark:text-white">1. Information We Collect</h2>
                  </div>
                  <p className="leading-relaxed text-lg">
                    We collect information you provide directly to us when you fill out a form, request an audit, or communicate with us. This may include your name, email address, phone number, store URL, and project requirements.
                  </p>
                  <p className="leading-relaxed text-lg">
                    We also collect technical data automatically when you interact with our website, such as IP addresses, browser types, and usage patterns, to help us optimize the site.
                  </p>
                </div>
              </Reveal>
              
              <Reveal delay={0.08}>
                <div className="space-y-6" id="usage">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-light dark:bg-white/10 rounded-2xl flex items-center justify-center text-navy dark:text-white">
                      <Shield size={24} />
                    </div>
                    <h2 className="text-3xl font-bold text-navy dark:text-white">2. How We Use Your Information</h2>
                  </div>
                  <p className="leading-relaxed text-lg">
                    We use the information we collect for various purposes, including to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-lg text-navy/70 dark:text-white/70">
                    <li>Provide, maintain, and improve our services.</li>
                    <li>Process your requests and build targeted project roadmaps.</li>
                    <li>Communicate with you regarding updates, support, and administrative messages.</li>
                    <li>Detect, investigate, and prevent fraudulent transactions or illegal activities.</li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-6" id="sharing">
                  <div className="flex items-center gap-4">
                    <h2 className="text-3xl font-bold text-navy dark:text-white">3. Information Sharing</h2>
                  </div>
                  <p className="leading-relaxed text-lg">
                    We are committed to maintaining your trust and we want you to understand when and with whom we may share information collected about you. We do not share your personal information with third parties except as necessary to provide our services, process payments, or as required by law.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-6" id="security">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-light dark:bg-white/10 rounded-2xl flex items-center justify-center text-navy dark:text-white">
                      <Lock size={24} />
                    </div>
                    <h2 className="text-3xl font-bold text-navy dark:text-white">4. Data Security</h2>
                  </div>
                  <p className="leading-relaxed text-lg">
                    We use reasonable administrative, technical, and physical measures to safeguard your personal information against loss, theft and unauthorized use, disclosure, or modification. However, please note that no internet transmission is completely secure.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-6" id="contact">
                  <div className="flex items-center gap-4">
                    <h2 className="text-3xl font-bold text-navy dark:text-white">5. Contact Us</h2>
                  </div>
                  <p className="leading-relaxed text-lg">
                    If you have any questions about this Privacy Policy, please contact us at <a href="mailto:sheunhost@gmail.com" className="text-[#6D28D9] dark:text-[#A78BFA] font-bold hover:underline">sheunhost@gmail.com</a>. Let's make sure your data is as safe as your business.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
