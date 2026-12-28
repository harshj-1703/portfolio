"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiCalendar, FiExternalLink, FiEye, FiShield } from "react-icons/fi";
import { FaAws } from "react-icons/fa";
import { achievements } from "../common/constants";
import type { Achievement, AchievementKind } from "../common/interfaces";
import SectionHeading from "./motion/SectionHeading";
import Reveal from "./motion/Reveal";

const featured = achievements.filter((a) => a.badge);
const others = achievements.filter((a) => !a.badge);

const kindStyle: Record<AchievementKind, { label: string; icon: React.ReactNode; tile: string }> = {
  certification: {
    label: "Certification",
    icon: <FiShield size={15} />,
    tile: "bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-400",
  },
  training: {
    label: "Training",
    icon: <FiBookOpen size={15} />,
    tile: "bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400",
  },
  achievement: {
    label: "Achievement",
    icon: <FiAward size={15} />,
    tile: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400",
  },
};

function FeaturedCert({ item, index }: { item: Achievement; index: number }) {
  return (
    <Reveal
      delay={index * 0.12}
      from="scale"
      // centre the last card when an odd number leaves it alone on its row
      className="lg:last:odd:col-span-2 lg:last:odd:w-[calc(50%-0.75rem)] lg:last:odd:mx-auto"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative h-full rounded-3xl p-[1.5px] bg-gradient-to-br from-blue-500 via-indigo-500 to-sky-400 shadow-lg shadow-blue-900/10 hover:shadow-2xl hover:shadow-blue-600/25 transition-shadow duration-300"
      >
        <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white dark:bg-gray-950 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 overflow-hidden">
          {/* soft glow behind the badge */}
          <div
            aria-hidden
            className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28),transparent_65%)] transition-opacity duration-500 opacity-60 group-hover:opacity-100"
          />
          <motion.div
            className="relative shrink-0"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
          >
            <Image
              src={item.badge!}
              alt={`${item.title} badge`}
              width={112}
              height={112}
              className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-xl transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-105"
            />
          </motion.div>

          <div className="relative flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                <FaAws size={16} /> Certified
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 rounded-full px-2 py-0.5">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-emerald-500" />
                </span>
                Active
              </span>
            </div>
            <h3 className="text-lg font-bold font-josefin leading-snug text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.issuer}</p>
            <p className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-300 mt-3">
              <span className="inline-flex items-center gap-1">
                <FiCalendar size={12} /> Issued {item.year}
              </span>
              {item.expiry && <span className="text-gray-400 dark:text-gray-500">Expires {item.expiry}</span>}
            </p>
            {item.verifyLink && (
              <a
                href={item.verifyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-full px-4 py-2 transition-colors duration-200"
              >
                <FiExternalLink size={13} /> Verify on Credly
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

/* Compact single-row item: icon | title + meta | action */
function OtherCard({ item, index }: { item: Achievement; index: number }) {
  const k = kindStyle[item.kind];
  const href = item.verifyLink ?? item.downloadLink;
  return (
    <Reveal delay={index * 0.04}>
      <div className="group flex items-center gap-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3 py-2.5 sm:px-4 hover:border-blue-400 dark:hover:border-blue-700 hover:translate-x-1 transition-all duration-300">
        <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${k.tile}`}>
          {item.issuer.startsWith("Amazon") ? <FaAws size={16} /> : k.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold leading-snug text-gray-900 dark:text-white">{item.title}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            <span className="font-semibold uppercase tracking-wide text-[10px] text-gray-400 dark:text-gray-500">{k.label}</span>
            <span className="text-gray-300 dark:text-gray-700"> · </span>
            {item.issuer}
            {item.year && <span className="text-gray-400 dark:text-gray-600"> · {item.year}</span>}
          </p>
        </div>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.verifyLink ? "Verify" : "View certificate"}
            aria-label={`${item.verifyLink ? "Verify" : "View certificate for"} ${item.title}`}
            className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-full px-2.5 py-1 transition-colors duration-200"
          >
            {item.verifyLink ? <FiExternalLink size={12} /> : <FiEye size={12} />}
            <span className="hidden sm:inline">{item.verifyLink ? "Verify" : "View"}</span>
          </a>
        )}
      </div>
    </Reveal>
  );
}

function Achievements() {
  return (
    <section
      id="achievements"
      className="relative flex flex-col items-center justify-center bg-gray-50 dark:bg-black text-gray-900 dark:text-white py-16 overflow-hidden"
    >
      <div className="container max-w-5xl mx-auto px-4">
        <SectionHeading title="Achievements & Certifications" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {featured.map((item, i) => (
            <FeaturedCert key={item.title} item={item} index={i} />
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
        <Reveal>
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-3 text-center sm:text-left">
            More certificates, training &amp; awards
          </h3>
        </Reveal>
        <div className="flex flex-col gap-2">
          {others.map((item, i) => (
            <OtherCard key={item.title} item={item} index={i} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
