import React, { useState } from "react";
import { MessageSquare, Sparkles } from "lucide-react";
import Chatbot from "./Chatbot";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Trigger Button */}
      <div className="fixed bottom-24 right-6 z-40 flex items-center">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-xs uppercase tracking-wider shadow-2xl hover:scale-105 transition-all duration-300 border border-white/20 violet-glow cursor-pointer"
          aria-label="Open Sheun Hub AI Chatbot"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <MessageSquare size={16} className="text-white group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline-block">Ask AI</span>
          <Sparkles size={12} className="text-white/90" />
        </button>
      </div>

      {/* AI Chatbot Drawer Modal */}
      <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
