import { motion, useScroll, useSpring } from "framer-motion";
import { ReactNode } from "react";
import { SEO } from "./SEO";
import { useLocation } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageWrapperProps {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string;
  schema?: Record<string, any> | Record<string, any>[];
  image?: string;
  type?: 'website' | 'article';
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleAuthor?: string;
  articleSection?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageWrapper({ 
  children, 
  className, 
  title, 
  description,
  canonical,
  keywords,
  schema,
  image,
  type = 'website',
  articlePublishedTime,
  articleModifiedTime,
  articleAuthor,
  articleSection,
  breadcrumbs
}: PageWrapperProps) {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  // If title is explicitly provided, use it. Otherwise, fallback to the default global title.
  const fullTitle = title ? title : "Shopify Migration, Development & Support | Sheun Hub";
  const defaultDesc = "Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical problems, and improve store performance.";
  const defaultImage = "/og-image.png";
  const ogImage = image || defaultImage;
  
  // Use provided canonical or fall back to current path
  const currentPath = canonical || location.pathname;
  const canonicalUrl = `https://www.sheun.online${currentPath === "/" ? "" : currentPath}`;

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.sheun.online/#organization",
    "name": "Sheun Hub",
    "alternateName": "Sheun Hub",
    "url": "https://www.sheun.online",
    "logo": "https://www.sheun.online/logo.png",
    "image": defaultImage,
    "email": "sheunhost@gmail.com",
    "founder": {
      "@type": "Person",
      "name": "Emmanuel Adedayo (Sheun)",
      "jobTitle": "Founder & Lead Developer",
      "image": "https://www.sheun.online/about/sheun-founder.webp"
    },
    "description": description || defaultDesc,
    "sameAs": [
      "https://github.com/sheunhost",
      "https://twitter.com/sheunhub",
      "https://www.linkedin.com/in/sheun-hub-26b876321"
    ],
    "areaServed": "Worldwide",
    "knowsAbout": [
      "Shopify Migration",
      "WooCommerce to Shopify Migration",
      "Wix to Shopify Migration",
      "WordPress to Shopify Migration",
      "Squarespace to Shopify Migration",
      "Etsy to Shopify Migration",
      "Shopify Development",
      "Liquid Programming",
      "Shopify Maintenance & Technical Support",
      "Shopify SEO",
      "Shopify Speed Optimization",
      "Conversion Rate Optimization (CRO)"
    ],
    "offers": {
      "@type": "Offer",
      "serviceType": "Shopify Migration, Custom Store Development, Maintenance, and Optimization",
      "seller": {
        "@type": "Organization",
        "name": "Sheun Hub"
      }
    }
  };

  const finalSchema = schema || defaultSchema;

  const breadcrumbSchema = currentPath !== '/' ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs && breadcrumbs.length > 0
      ? breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": `https://www.sheun.online${crumb.path === "/" ? "" : crumb.path}`
        }))
      : [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.sheun.online"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": fullTitle.split('|')[0].trim(),
            "item": canonicalUrl
          }
        ]
  } : null;


  return (
    <>
      <SEO 
        title={fullTitle} 
        description={description || defaultDesc} 
        canonical={canonicalUrl} 
        schema={finalSchema} 
        breadcrumbSchema={breadcrumbSchema} 
        keywords={keywords} 
        image={ogImage}
        type={type}
        articlePublishedTime={articlePublishedTime}
        articleModifiedTime={articleModifiedTime}
        articleAuthor={articleAuthor}
        articleSection={articleSection}
      />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      
      {children}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#C026D3] origin-left z-[100]" style={{ scaleX }} />
    </motion.main>
    </>
  );
}
