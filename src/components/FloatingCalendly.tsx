import { useLocation } from "react-router-dom";
import { openCalendlyPopup } from "../lib/utils";
import { Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingCalendly() {
  const location = useLocation();

  // "across all page excetp blog"
  if (location.pathname.startsWith("/blog")) {
    return null;
  }

  return (
    <div className="hidden md:block fixed bottom-6 left-6 z-[100]">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={openCalendlyPopup}
        aria-label="Book Strategy Call"
        className="bg-navy dark:bg-[#18181B] hover:bg-[#1E293B] dark:hover:bg-[#27272A] text-white px-5 md:px-8 py-3 md:py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-3 border border-white/15 dark:border-[#8B5CF6]/45 group cursor-pointer transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-[#6D28D9] text-white flex items-center justify-center group-hover:bg-[#8B5CF6] transition-colors shrink-0">
          <Calendar size={18} />
        </div>
        <span className="text-sm md:text-base hidden sm:inline-block tracking-wide">
          Book Strategy Call
        </span>
      </motion.button>
    </div>
  );
}
