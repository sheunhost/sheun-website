import { motion } from "framer-motion";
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
  type?: 'website' | 'article' | 'blog';
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  articleAuthor?: string;
  articleSection?: string;
  breadcrumbs?: BreadcrumbItem[];
  noindex?: boolean;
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
  breadcrumbs,
  noindex = false,
}: PageWrapperProps) {
  const location = useLocation();

  const fullTitle = title ? title : "Shopify Development & E-Commerce Growth | Sheun Hub";
  const defaultDesc = "Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical problems, and improve store performance.";
  const defaultImage = "https://www.sheun.online/og-image.png";
  const ogImage = image
    ? (image.startsWith("http") ? image : `https://www.sheun.online${image.startsWith("/") ? "" : "/"}${image}`)
    : defaultImage;

  const currentPath = canonical || location.pathname;
  const normalizedPath = currentPath === "/" ? "" : currentPath.replace(/\/+$/, "");
  const canonicalUrl = `https://www.sheun.online${normalizedPath}`;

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
      "image": "https://www.sheun.online/about/sheun-founder.webp",
      "sameAs": [
        "https://www.linkedin.com/in/sheun-hub-26b876321",
        "https://www.upwork.com/freelancers/~017eb19011cd354946",
        "https://github.com/sheunhost",
        "https://twitter.com/sheunhub"
      ]
    },
    "description": description || defaultDesc,
    "sameAs": [
      "https://www.linkedin.com/in/sheun-hub-26b876321",
      "https://www.upwork.com/freelancers/~017eb19011cd354946",
      "https://github.com/sheunhost",
      "https://twitter.com/sheunhub"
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

  const breadcrumbSchema = !noindex && currentPath !== '/' ? {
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
        noindex={noindex}
      />
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </>
  );
}
