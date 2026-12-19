import { motion } from "framer-motion";
import { Clock, Calendar, CheckCircle2, ArrowRight, Zap, Code, MessageSquare, Send } from "lucide-react";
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
  { name: "Alex R.", text: "This guide helped us cut our mobile load time from 4.8s down to 1.3s. Massive boost in conversion rate!" }
];

export default function ShopifySpeedOptimization({ isEmbedded = false }: { isEmbedded?: boolean }) {
  const nameInputId = useId();
  const commentInputId = useId();
  const [comments, setComments] = useState<{name: string, text: string}[]>(() => {
    try {
      const saved = localStorage.getItem('comments_ShopifySpeed');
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
      localStorage.setItem('comments_ShopifySpeed', JSON.stringify(comments));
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
          In the fast-paced world of digital commerce, the speed of your Shopify store is not just a technical metric; it is the single most important factor in your conversion rate marketing. In 2026, user expectations have reached a peak where even a 100-millisecond delay can result in a measurable drop in revenue.
        </p>

        <div className="bg-light dark:bg-white/5 p-8 rounded-2xl border border-navy/5 dark:border-white/5 my-10 hidden md:block">
          <h4 className="text-xs font-bold text-navy dark:text-white uppercase tracking-[0.2em] mb-6">Table of Contents</h4>
          <ul className="space-y-3 m-0 p-0 list-none text-sm text-navy/70 dark:text-white/70">
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-green" /> 1. Mastering Image Architecture & Responsive Formats</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-[#8B5CF6]" /> 2. The Font-Display Swap Strategy for Sub-Second FCP</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-[#FF6B4A]" /> 3. Reducing the "App Tax" and Liquid Loop Bloat</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-emerald-500" /> 4. Customer Events / Web Pixels Sandbox Architecture</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-blue-500" /> 5. Frequently Asked Questions</li>
          </ul>
        </div>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">1. Mastering Image Architecture</h2>
        </Reveal>
        <p>
          The most common bandwidth-killer in Shopify is unoptimized imagery. While Shopify does provide some automatic optimization, you must take control of your image architecture using <code>srcset</code> and next-gen formats.
        </p>
        
        <div className="bg-navy p-8 sm:p-10 rounded-2xl text-white my-8 space-y-4 font-sans border border-white/10">
          <h4 className="text-[#A78BFA] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
            <Code size={18} /> Technical Implementation: Responsive Images
          </h4>
          <p className="text-white/70 text-sm leading-relaxed">
            Use this Liquid snippet to ensure browsers only download the resolution they actually need:
          </p>
          <div className="bg-black/40 p-5 rounded-xl border border-white/10 font-mono text-xs overflow-x-auto text-emerald-400">
            <p>{"<img src=\"{{ image | img_url: 'master' }}\""}</p>
            <p className="pl-4">{"loading=\"lazy\""}</p>
            <p className="pl-4">{"srcset=\"{{ image | img_url: '400x' }} 400w, {{ image | img_url: '800x' }} 800w, {{ image | img_url: '1200x' }} 1200w\""}</p>
            <p className="pl-4">{"alt=\"{{ image.alt | escape }}\" >"}</p>
          </div>
        </div>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">2. The Font-Display Swap Strategy</h2>
        </Reveal>
        <p>
          Custom brand fonts are beautiful, but they cause FOUT (Flash of Unstyled Text) or FOIT (Flash of Invisible Text). In 2026, you should prioritize <strong>System Fonts</strong> for body copy or enforce non-blocking font swapping.
        </p>
        <div className="bg-light dark:bg-white/5 p-6 sm:p-8 rounded-2xl border-l-4 border-[#6D28D9] dark:border-[#A78BFA] my-8">
          <h4 className="text-lg font-bold text-navy dark:text-white mb-2 font-sans">CSS Optimization Rule:</h4>
          <div className="bg-white dark:bg-navy p-3 rounded-xl border border-navy/5 dark:border-white/5 font-mono text-xs text-[#6D28D9] dark:text-[#A78BFA] mb-3 inline-block">
            font-display: swap;
          </div>
          <p className="text-sm m-0 italic text-navy/75 dark:text-white/75">Adding this single line to your <code>@font-face</code> declarations ensures the browser shows a fallback font instantly while your custom font downloads in the background.</p>
        </div>

        <Reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy dark:text-white mt-12 mb-6 font-sans tracking-tight">3. Reducing the "App Tax"</h2>
        </Reveal>
        <p>
          Every app you install adds potentially blocking JavaScript. Perform a monthly code audit. Search your <code>theme.liquid</code> for external domains like <code>cdn.appname.com</code> and remove residues from uninstalled apps.
        </p>
        <ul className="space-y-4 my-6 list-none p-0">
          <li className="flex gap-3">
            <CheckCircle2 className="text-[#6D28D9] dark:text-[#A78BFA] mt-1 shrink-0" size={20} />
            <div className="text-navy dark:text-white text-base"><strong>GTM Consolidation:</strong> Move all your individual tracking scripts into a single optimized Google Tag Manager container.</div>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="text-[#6D28D9] dark:text-[#A78BFA] mt-1 shrink-0" size={20} />
            <div className="text-navy dark:text-white text-base"><strong>Lazy Load Video:</strong> Never use autoplaying Shopify videos above the fold without <code>preload="none"</code> tags if they aren't critical to the UX.</div>
          </li>
        </ul>

        <Reveal>
          <div className="bg-navy p-8 sm:p-12 rounded-3xl text-white my-12 shadow-xl font-sans border border-white/10">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-14 h-14 bg-[#6D28D9]/25 rounded-2xl flex items-center justify-center shrink-0">
                <Zap className="text-[#A78BFA]" size={28} />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold m-0 text-white">Need a Speed Specialist?</h3>
                <p className="text-white/75 uppercase tracking-widest text-xs font-bold mt-1">Deep-Dive Technical Performance Audits</p>
              </div>
            </div>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8">
              Speed isn't just about apps. It's about how your Liquid code communicates with your HTML. I rebuild theme architectures to achieve 90+ Mobile Core Web Vital scores.
            </p>
            <Link to="/apply#apply-form" className="btn-shine bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold px-8 py-4 rounded-xl inline-flex items-center gap-3 transition-colors shadow-lg">
              Audit My Store Speed <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mt-12">
        {generateContentBlocks(2640, 3).map((block, i) => {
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
            <textarea id={commentInputId} required value={newComment} onChange={(e) => { setNewComment(e.target.value); if (commentError) setCommentError(null); if (commentSuccess) setCommentSuccess(false); }} rows={4} className="w-full bg-light dark:bg-white/5 border border-navy/15 dark:border-white/15 rounded-xl py-3 px-4 focus:border-[#6D28D9] dark:focus:border-[#A78BFA] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60 resize-none text-sm" placeholder="Share your speed optimization experience or questions..." />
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

  const postData = blogPostsData["2"];

  return (
    <PageWrapper
      title="How to Speed Up Your Shopify Store in 2026 | Sheun Hub"
      description="Step-by-step guide to Shopify speed optimization and Core Web Vitals. Eliminate script bloat, lazy-load assets, and achieve sub-1.5s mobile load times."
      keywords="Shopify Speed Optimization, Core Web Vitals Shopify, improve Shopify pagespeed, Shopify developer speed, Shopify speed optimization, Shopify speed expert"
      canonical="/blog/shopify-speed-optimization"
      image="/blog/blog-2.webp"
      type="article"
      articlePublishedTime="2026-04-10T08:00:00Z"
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
          url="https://www.sheun.online/blog/shopify-speed-optimization"
          title={postData.heading}
          description={postData.description}
          image={postData.image}
          category={postData.category}
        />
      </div>
    </PageWrapper>
  );
}
