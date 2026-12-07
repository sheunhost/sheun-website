import React, { useState } from "react";
import { MessageSquare, Sparkles } from "lucide-react";
import Chatbot from "./Chatbot";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Trigger Button */}
      <div className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-4 md:bottom-24 md:right-6 z-40 flex items-center">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center justify-center gap-2 w-[52px] h-[52px] md:w-auto md:h-auto p-0 md:px-5 md:py-3.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-xs uppercase tracking-wider shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20 violet-glow cursor-pointer"
          aria-label="Open Sheun Hub AI Chatbot"
        >
          <span className="relative hidden md:flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <MessageSquare size={18} className="text-white md:size-4 group-hover:rotate-12 transition-transform" />
          <span className="hidden md:inline-block">Ask AI</span>
          <Sparkles size={12} className="hidden md:inline-block text-white/90" />
        </button>
      </div>

      {/* AI Chatbot Drawer Modal */}
      <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
