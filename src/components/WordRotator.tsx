import { useState, useEffect, useMemo } from "react";
import { m, AnimatePresence } from "framer-motion";

export function WordRotator({
  words,
  interval = 5000,
  className = "",
  wordClassName = "",
}: {
  words: string[];
  interval?: number;
  className?: string;
  wordClassName?: string;
}) {
  const [index, setIndex] = useState(0);
  const [hasRotated, setHasRotated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Reserve the longest word dimensions so word swaps never trigger layout shifts (CLS = 0)
  const longestWord = useMemo(() => {
    if (!words || words.length === 0) return "";
    return words.reduce((a, b) => (b.length >= a.length ? b : a), words[0]);
  }, [words]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIndex(0);
        setHasRotated(false);
      }
    };

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !words || words.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setHasRotated(true);
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval, prefersReducedMotion]);

  if (!words || words.length === 0) {
    return null;
  }

  return (
    <span
      className={`inline-grid grid-cols-1 grid-rows-1 align-baseline justify-items-start relative overflow-visible whitespace-nowrap ${className}`}
      data-rotating-terms={words.join(", ")}
    >
      {/* Invisible sizer to lock container dimensions to the largest word */}
      <span
        className="col-start-1 row-start-1 invisible select-none pointer-events-none"
        aria-hidden="true"
      >
        {longestWord}
      </span>
      <span className="col-start-1 row-start-1 inline-block" aria-live="off">
        {prefersReducedMotion ? (
          <span className={`inline-block ${wordClassName}`}>{words[0]}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={words[index]}
              initial={hasRotated ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className={`inline-block ${wordClassName}`}
            >
              {words[index]}
            </m.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}

