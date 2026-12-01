"use client";
import React from "react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  subtitle?: string;
  className?: string;
};

/** Section title with an animated gradient underline that draws in on scroll. */
export default function SectionHeading({ title, subtitle, className = "mb-10" }: Props) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <motion.h2
        className="text-3xl sm:text-4xl font-bold font-josefin text-blue-900 dark:text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {title}
      </motion.h2>
      <motion.span
        aria-hidden
        className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-500 origin-center"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
      />
      {subtitle && (
        <motion.p
          className="mt-4 max-w-xl text-sm text-gray-500 dark:text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
