import { motion } from "framer-motion";
import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { SEO } from "../../components/SEO";

interface AutomationPageWrapperProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  schema?: Record<string, any>;
  image?: string;
  noindex?: boolean;
}

export default function AutomationPageWrapper({
  children,
  className,
  title,
  description,
  canonical,
  keywords,
  schema,
  image,
  noindex = false
}: AutomationPageWrapperProps) {
  const location = useLocation();

  const fullTitle = title 
    ? title 
    : "AI Automation, Workflows & CRM Systems | Sheun Hub";

  const defaultDesc = description || "Sheun Hub builds intelligent AI workflows, custom GoHighLevel CRMs, AI chatbots, voice agents, and business process automations that scale operations without extra headcount.";
  
  const defaultImage = image
    ? (image.startsWith("http") ? image : `https://www.sheun.online${image.startsWith("/") ? "" : "/"}${image}`)
    : "https://www.sheun.online/og-image.png";
  
  const currentPath = canonical || location.pathname;
  const normalizedPath = currentPath === "/" ? "/automation" : currentPath.replace(/\/+$/, "");
  const canonicalUrl = `https://www.sheun.online${normalizedPath}`;

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Sheun Hub Automation Division",
    "parentOrganization": {
      "@type": "ProfessionalService",
      "@id": "https://www.sheun.online/#organization",
      "name": "Sheun Hub",
      "url": "https://www.sheun.online"
    },
    "alternateName": "Sheun Hub AI Automation & Workflow Division",
    "url": "https://www.sheun.online/automation",
    "logo": "https://www.sheun.online/logo.png",
    "image": defaultImage,
    "email": "sheunhost@gmail.com",
    "founder": {
      "@type": "Person",
      "name": "Emmanuel Adedayo (Sheun)",
      "jobTitle": "Founder & Lead Developer",
      "url": "https://www.sheun.online/about",
      "sameAs": [
        "https://github.com/sheunhost",
        "https://twitter.com/sheunhub",
        "https://www.linkedin.com/in/sheun-hub-26b876321"
      ]
    },
    "description": defaultDesc,
    "slogan": "Automate Smarter. Scale Faster.",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "GB"
    },
    "sameAs": [
      "https://github.com/sheunhost",
      "https://twitter.com/sheunhub",
      "https://www.linkedin.com/in/sheun-hub-26b876321"
    ],
    "areaServed": "Worldwide",
    "knowsAbout": [
      "AI Workflow Automation",
      "GoHighLevel CRM Architecture",
      "Conversational AI Chatbots",
      "AI Voice Agents",
      "Business Process Automation",
      "CRM Integration and Data Migration",
      "Email Marketing Automation",
      "Zapier, Make.com and n8n Engineering"
    ],
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "USD",
      "name": "AI Automation & Workflow Solutions"
    }
  };

  const finalSchema = schema || defaultSchema;

  const breadcrumbSchema = !noindex && currentPath !== '/automation' ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.sheun.online"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Automation",
        "item": "https://www.sheun.online/automation"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": fullTitle.split('|')[0].trim(),
        "item": canonicalUrl
      }
    ]
  } : null;

  return (
    <>
      <SEO 
        title={fullTitle} 
        description={defaultDesc} 
        canonical={canonicalUrl} 
        schema={finalSchema} 
        breadcrumbSchema={breadcrumbSchema} 
        keywords={keywords} 
        image={defaultImage}
        noindex={noindex}
      />
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`min-h-screen bg-white text-[#0F172A] selection:bg-cyan-500 selection:text-white ${className || ""}`}
      >
        {children}
      </motion.div>
    </>
  );
}
