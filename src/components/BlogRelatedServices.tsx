import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { RelevantService } from "../data/blogPostsData";
import Reveal from "./motion/Reveal";

interface BlogRelatedServicesProps {
  services: RelevantService[];
  category?: string;
}

export default function BlogRelatedServices({ services, category }: BlogRelatedServicesProps) {
  if (!services || services.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-navy/10 dark:border-white/10">
      <div className="bg-gradient-to-br from-light via-white to-light dark:from-white/5 dark:via-navy dark:to-white/5 p-8 md:p-12 rounded-3xl border border-navy/10 dark:border-white/10 shadow-xl">
        <div className="flex items-center gap-3 text-[#6D28D9] dark:text-[#A78BFA] mb-4">
          <Sparkles size={20} />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">
            Relevant Shopify Services
          </span>
        </div>
        
        <Reveal>
          <h3 className="text-2xl md:text-3xl font-bold text-navy dark:text-white mb-3 tracking-tight">
            Turn These Insights Into High-Converting Execution
          </h3>
        </Reveal>
        
        <p className="text-[#475569] dark:text-white/75 mb-8 max-w-2xl text-base leading-relaxed">
          Need hands-on technical execution or custom Shopify engineering? Explore the specialized services below designed specifically to solve these challenges:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <Reveal key={idx} delay={idx * 0.08}>
              <Link
                to={service.path}
                className="group p-6 rounded-2xl bg-white dark:bg-white/5 border border-navy/10 dark:border-white/10 hover:border-[#6D28D9]/50 dark:hover:border-[#A78BFA]/50 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#6D28D9]/10 dark:bg-[#8B5CF6]/20 text-[#6D28D9] dark:text-[#A78BFA]">
                      {service.tag}
                    </span>
                    <ArrowRight size={16} className="text-[#475569] dark:text-white/60 group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] group-hover:translate-x-1 transition-all" />
                  </div>
                  <h4 className="text-lg font-bold text-navy dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors mb-2">
                    {service.title}
                  </h4>
                  <p className="text-sm text-[#475569] dark:text-white/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-navy/10 dark:border-white/10 flex items-center gap-2 text-xs font-bold text-[#6D28D9] dark:text-[#A78BFA]">
                  <CheckCircle2 size={14} />
                  <span>Learn more about this service</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
