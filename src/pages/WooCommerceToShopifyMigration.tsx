import { motion } from "framer-motion";
import { Clock, Calendar, CheckCircle2, ShieldCheck, Database, RefreshCw, MessageSquare, Send, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useId } from "react";
import PageWrapper from "../components/PageWrapper";
import BlogArticleHeader from "../components/BlogArticleHeader";
import SocialShare from "../components/SocialShare";
import { generateContentBlocks, faqsData } from "../data/blogExpandedData";
import { PullQuote, CalloutBox, FAQSection } from "../components/BlogDeepDive";
import { blogPostsData } from "../data/blogPostsData";
import Reveal from "../components/motion/Reveal";

const DEFAULT_COMMENTS = [
  { name: "David K.", text: "This checklist is a lifesaver. I was terrified of losing my organic traffic rankings during our store migration." }
];

export default function WooCommerceToShopifyMigration({ isEmbedded = false }: { isEmbedded?: boolean }) {
  const nameInputId = useId();
  const commentInputId = useId();
  const [comments, setComments] = useState<{name: string, text: string}[]>(() => {
    try {
      const saved = localStorage.getItem('comments_WooToShopify');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return DEFAULT_COMMENTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('comments_WooToShopify', JSON.stringify(comments));
    } catch {
      // Ignore storage write errors
    }
  }, [comments]);

  const [newComment, setNewComment] = useState("");
  const [commentName, setCommentName] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);
  const [commentSuccess, setCommentSuccess] = useState(false);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = commentName.trim();
    const trimmedComment = newComment.trim();
    if (trimmedName.length < 2) {
      setCommentError("Please enter your name (at least 2 characters).");
      setCommentSuccess(false);
      return;
    }
    if (trimmedComment.length < 3) {
      setCommentError("Please enter a comment before posting.");
      setCommentSuccess(false);
      return;
    }
    setComments([...comments, { name: trimmedName, text: trimmedComment }]);
    setNewComment("");
    setCommentName("");
    setCommentError(null);
    setCommentSuccess(true);
  };

  const articleBody = (
    <div className="container mx-auto px-6 max-w-4xl py-12">
      <div className="prose prose-lg md:prose-xl max-w-none prose-headings:font-bold prose-headings:text-navy dark:text-white prose-p:text-navy/80 dark:text-white/80 prose-p:leading-relaxed font-sans">
        <p className="text-xl md:text-2xl leading-relaxed text-navy/90 dark:text-white/90 mb-10 font-serif italic">
          Migrating from WooCommerce to Shopify is a strategic transition that unlocks enterprise scalability, eliminates hosting maintenance, and improves checkout reliability. However, without a meticulous SEO migration roadmap, you risk 404 indexing errors and sudden organic ranking drops.
        </p>

        <div className="bg-light dark:bg-white/5 p-8 rounded-2xl border border-navy/5 dark:border-white/5 my-10 hidden md:block">
          <h4 className="text-xs font-bold text-navy dark:text-white uppercase tracking-[0.2em] mb-6">Table of Contents</h4>
          <ul className="space-y-3 m-0 p-0 list-none text-sm text-navy/70 dark:text-white/70">
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-green" /> 1. The URL Structural Conflict & 301 Redirect Mapping</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-[#8B5CF6]" /> 2. Customer Account & Order History Migration</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-[#FF6B4A]" /> 3. Meta Data & Schema Markup Preservation</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-emerald-500" /> 4. DNS Switchover & Post-Launch Indexing Audit</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-blue-500" /> 5. Frequently Asked Questions</li>
          </ul>
        </div>

        <div className="flex items-start gap-4 bg-light dark:bg-white/5 p-6 sm:p-8 rounded-2xl border-l-4 border-[#6D28D9] dark:border-[#A78BFA] my-8">
          <ShieldCheck className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-1" size={28} />
          <p className="text-base sm:text-lg font-sans font-medium text-navy dark:text-white m-0 italic">
            "When migrating eCommerce platforms, treat your existing URL structure as sacred. Every unmapped link is lost revenue and wasted domain authority."
          </p>
        </div>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">
            1. The URL Structural Conflict & 301 Redirect Mapping
          </h2>
        </Reveal>
        <p>
          WooCommerce uses dynamic category endpoints such as <code>/product-category/accessories/</code>, whereas Shopify enforces standard paths like <code>/collections/accessories</code>. You must export your full XML sitemap and build comprehensive 1-to-1 301 redirects within Shopify's URL Redirects manager before making the DNS switch.
        </p>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">
            2. Preserving Historical Meta Data & Structured Schema
          </h2>
        </Reveal>
        <p>
          Ensure all product meta titles, descriptions, and custom schema markups are systematically exported from Yoast/RankMath and mapped to Shopify's product fields and JSON-LD templates to retain rich snippet visibility in search results.
        </p>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">
            3. DNS Cutover & Google Search Console Validation
          </h2>
        </Reveal>
        <p>
          Execute your DNS migration during off-peak hours, verify SSL certificate provisioning, and immediately submit your updated Shopify <code>sitemap.xml</code> in Google Search Console to accelerate crawler re-indexing.
        </p>
      </div>

      <div className="mt-12">
        {generateContentBlocks(3500, 12).map((block, i) => {
          if (block.type === 'pullquote') return <PullQuote key={i}>{block.content}</PullQuote>;
          if (block.type === 'callout') return <CalloutBox key={i} title={block.title}>{block.content}</CalloutBox>;
          return <p key={i} className="mb-6 text-navy/80 dark:text-white/80 leading-relaxed text-base sm:text-lg">{block.content}</p>;
        })}
        <FAQSection faqs={faqsData} />
      </div>
      
      {/* Discussion & Comments */}
      <div className="pt-12 mt-12 border-t border-navy/10 dark:border-white/10">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <MessageSquare className="w-6 h-6 text-[#6D28D9] dark:text-[#A78BFA]" />
            <h3 className="text-2xl font-bold text-navy dark:text-white tracking-tight">Discussion ({comments.length})</h3>
          </div>
        </Reveal>

        <div className="space-y-6 mb-12">
          {comments.map((comment, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="bg-light dark:bg-white/5 p-6 rounded-2xl border border-navy/5 dark:border-white/5 space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#6D28D9]/15 dark:bg-[#A78BFA]/20 text-[#6D28D9] dark:text-[#A78BFA] rounded-full flex items-center justify-center font-bold text-xs">{comment.name.charAt(0)}</div>
                  <span className="font-bold text-navy dark:text-white text-base">{comment.name}</span>
                </div>
                <p className="text-navy/75 dark:text-white/75 leading-relaxed text-sm pl-11">{comment.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <form onSubmit={handleAddComment} noValidate className="bg-white dark:bg-navy/60 p-6 sm:p-8 rounded-2xl border border-navy/10 dark:border-white/10 space-y-4">
          <h4 className="text-lg font-bold text-navy dark:text-white mb-2">Leave a Comment</h4>
          <div>
            <label htmlFor={nameInputId} className="text-xs font-bold text-[#475569] dark:text-white/80 uppercase tracking-wider block mb-1">Name *</label>
            <input id={nameInputId} type="text" required value={commentName} onChange={(e) => { setCommentName(e.target.value); if (commentError) setCommentError(null); if (commentSuccess) setCommentSuccess(false); }} className="w-full bg-light dark:bg-white/5 border border-navy/15 dark:border-white/15 rounded-xl py-3 px-4 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60 text-sm" placeholder="Your Name" />
          </div>
          <div>
            <label htmlFor={commentInputId} className="text-xs font-bold text-[#475569] dark:text-white/80 uppercase tracking-wider block mb-1">Your Context / Comment *</label>
            <textarea id={commentInputId} required value={newComment} onChange={(e) => { setNewComment(e.target.value); if (commentError) setCommentError(null); if (commentSuccess) setCommentSuccess(false); }} rows={4} className="w-full bg-light dark:bg-white/5 border border-navy/15 dark:border-white/15 rounded-xl py-3 px-4 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60 resize-none text-sm" placeholder="Share your migration experience or questions..." />
          </div>
          {commentError && (
            <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">
              {commentError}
            </p>
          )}
          {commentSuccess && (
            <p role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Comment posted!
            </p>
          )}
          <button type="submit" className="btn-shine bg-navy dark:bg-[#6D28D9] text-white px-6 py-3 rounded-xl font-bold text-sm tracking-wider uppercase inline-flex items-center gap-2 hover:bg-[#6D28D9] dark:hover:bg-[#5B21B6] transition-all shadow-md cursor-pointer">
            Post Comment <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );

  if (isEmbedded) {
    return articleBody;
  }

  const postData = blogPostsData["5"];

  return (
    <PageWrapper
      title="How to Migrate from WooCommerce to Shopify Without Losing SEO | Sheun Hub"
      description="The definitive WooCommerce to Shopify SEO migration checklist. Master 301 URL redirect mapping, structured data preservation, order history migration, and DNS cutover."
      keywords="WooCommerce to Shopify Migration, Shopify SEO Migration Guide, WooCommerce to Shopify 301 redirects, migrate store to shopify, WooCommerce SEO preserve"
      canonical="/blog/woocommerce-to-shopify-migration"
      image="/blog/blog-5.webp"
      type="article"
      articlePublishedTime="2026-04-02T08:00:00Z"
      articleModifiedTime="2026-09-21T08:00:00Z"
      articleAuthor="Emmanuel Adedayo (Sheun)"
      articleSection="Shopify Tips"
    >
      <BlogArticleHeader post={postData} />
      <div className="bg-white dark:bg-navy">
        {articleBody}
      </div>
      <div className="container mx-auto px-6 max-w-4xl">
        <SocialShare
          url="https://www.sheun.online/blog/woocommerce-to-shopify-migration"
          title={postData.heading}
          description={postData.description}
          image={postData.image}
          category={postData.category}
        />
      </div>
    </PageWrapper>
  );
}
