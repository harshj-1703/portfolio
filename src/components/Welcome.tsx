"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import HeroCanvas from "./HeroCanvas";
import ThemeToggle from "./ThemeToggle";

import { socialMediaLinks } from "../common/constants";

function Welcome() {
  return (
    <section
      id="welcome"
      className="flex items-center justify-center min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white relative overflow-hidden"
    >
      <HeroCanvas />

      {/* Top-right: social links + theme toggle */}
      <div className="absolute top-4 right-3 sm:right-5 z-20 flex items-center gap-2">
        <div className="flex items-center space-x-2 sm:space-x-3 bg-black/60 dark:bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5 sm:px-4 sm:py-2 border border-white/10">
          {socialMediaLinks.map((link) => (
            <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center">
              <Image src={link.logo} alt={link.name} width={28} height={28} className="w-5 h-5 sm:w-7 sm:h-7 cursor-pointer transition-transform transform hover:scale-110" />
            </a>
          ))}
        </div>
        <ThemeToggle />
      </div>

      {/* Programming GIF */}
      <div className="absolute top-4 left-5 z-20">
        <motion.img
          src="/Programming_Languages.gif"
          alt="Programming Languages"
          className="w-12 h-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-blue-900/70 dark:text-white/60 hover:text-blue-700 dark:hover:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          className="block w-5 h-8 rounded-full border-2 border-current relative"
          aria-hidden
        >
          <motion.span
            className="absolute left-1/2 top-1.5 -ml-[2px] w-1 h-1.5 rounded-full bg-current"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.span>
      </motion.a>

      {/* Main content */}
      <div className="container justify-center mx-auto flex flex-col md:flex-row items-center px-4 z-10">
        {/* Logo: zoomed so the HJ mark fills the circle instead of floating in grey padding */}
        <motion.div
          className="flex-shrink-0 mb-6 md:mb-0 md:mr-10 relative w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full overflow-hidden glowing-border bg-[#c9d3d9]"
          initial={{ opacity: 0, x: -100, rotate: -10, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 80, damping: 10 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-hero.webp"
            alt="Harsh Jolapara"
            width={176}
            height={176}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="text-center md:text-left">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-[80px] leading-tight font-extrabold cursor-pointer font-josefin dark:text-white text-blue-900"
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            initial={{ opacity: 0, x: -150 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Harsh Jolapara
          </motion.h1>
          <motion.h2
            className="text-2xl sm:text-3xl md:text-[40px] mt-4 font-semibold cursor-pointer font-playwritegbs dark:text-white text-blue-900"
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            initial={{ opacity: 0, x: 150 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            Software Developer
          </motion.h2>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
