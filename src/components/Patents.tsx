"use client";
import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiShield } from "react-icons/fi";
import { FaRegCopyright } from "react-icons/fa";
import { patents } from "../common/constants";
import SectionHeading from "./motion/SectionHeading";
import Reveal from "./motion/Reveal";

const styles = {
  Patent: {
    icon: <FiShield size={26} />,
    ring: "from-blue-500 via-sky-400 to-cyan-400",
    tile: "from-blue-600 to-cyan-500",
    pill: "text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/70 border-blue-200 dark:border-blue-900",
    glow: "bg-[radial-gradient(circle,rgba(59,130,246,0.3),transparent_65%)]",
    button: "bg-blue-700 hover:bg-blue-600",
    label: "Patent",
  },
  Copyright: {
    icon: <FaRegCopyright size={24} />,
    ring: "from-purple-500 via-fuchsia-500 to-pink-400",
    tile: "from-purple-600 to-fuchsia-500",
    pill: "text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/70 border-purple-200 dark:border-purple-900",
    glow: "bg-[radial-gradient(circle,rgba(168,85,247,0.3),transparent_65%)]",
    button: "bg-purple-700 hover:bg-purple-600",
    label: "Copyright",
  },
} as const;

function Patents() {
  return (
    <section
      id="patents"
      className="flex flex-col items-center justify-center bg-white dark:bg-black text-gray-900 dark:text-white py-16"
    >
      <div className="container max-w-4xl mx-auto px-4">
        <SectionHeading title="Patents & Copyrights" subtitle="Original work recognised as intellectual property." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {patents.map((item, index) => {
            const s = styles[item.type as keyof typeof styles] ?? styles.Patent;
            return (
              <Reveal key={item.title} delay={index * 0.12} from={index % 2 === 0 ? "left" : "right"}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`group h-full rounded-3xl p-[1.5px] bg-gradient-to-br ${s.ring} shadow-lg shadow-black/5`}
                >
                  <div className="relative h-full rounded-[calc(1.5rem-1.5px)] bg-white dark:bg-gray-950 p-6 flex flex-col overflow-hidden">
                    <div
                      aria-hidden
                      className={`absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500 ${s.glow}`}
                    />

                    <div className="relative flex items-center gap-4 mb-5">
                      <div
                        className={`w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${s.tile} text-white flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110`}
                      >
                        {s.icon}
                      </div>
                      <div>
                        <span className={`inline-block text-[10px] font-bold uppercase tracking-wider border rounded-full px-2.5 py-0.5 ${s.pill}`}>
                          {s.label}
                        </span>
                        <h3 className="text-xl font-bold font-josefin mt-1.5 leading-snug">{item.title}</h3>
                      </div>
                    </div>

                    {item.number && (
                      <p className="relative text-xs text-gray-500 mb-2 font-mono">{item.number}</p>
                    )}

                    <p className="relative text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                      {item.description}
                    </p>

                    {item.download && (
                      <a
                        href={item.download}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`relative mt-5 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-white rounded-full px-4 py-2 transition-colors duration-200 ${s.button}`}
                      >
                        View {item.downloadLabel ?? "certificate"}
                        <FiArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Patents;
