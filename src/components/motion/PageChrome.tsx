"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

/**
 * Site-wide motion wrapper: respects the OS "reduce motion" setting, and adds a
 * scroll-progress bar plus a back-to-top button.
 */
export default function PageChrome({ children }: { children: React.ReactNode }) {
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const [showTop, setShowTop] = useState(false);

  useEffect(
    () =>
      scrollY.on("change", (y) => {
        // Hide near the footer so the button doesn't cover its social links.
        const nearBottom = y + window.innerHeight > document.documentElement.scrollHeight - 140;
        setShowTop(y > 700 && !nearBottom);
      }),
    [scrollY]
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500"
        style={{ scaleX }}
      />
      {children}
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-blue-700 hover:bg-blue-600 text-white shadow-lg shadow-blue-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
          >
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
