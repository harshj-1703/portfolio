"use client";
import Image from "next/image";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiBriefcase, FiCheck, FiCode, FiGithub, FiGlobe, FiLock } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";
import { industrialProjects, projects } from "../common/constants";
import type { IndustrialProject, Project } from "../common/interfaces";
import SectionHeading from "./motion/SectionHeading";

type Filter = "all" | "industrial" | "personal";

const FILTERS: { key: Filter; label: string; count: number }[] = [
  { key: "all", label: "All", count: industrialProjects.length + projects.length },
  { key: "industrial", label: "Industrial", count: industrialProjects.length },
  { key: "personal", label: "Personal", count: projects.length },
];

const cardMotion = {
  layout: true,
  initial: { opacity: 0, y: 24, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.15 },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
};

function linkMeta(link: string) {
  if (link.includes("github.com")) return { label: "GitHub", icon: <FiGithub size={14} /> };
  if (link.includes("play.google.com")) return { label: "Play Store", icon: <FaGooglePlay size={12} /> };
  return { label: "Live Demo", icon: <FiGlobe size={14} /> };
}

/* ── Industrial: indigo "enterprise" card, gradient header, achievement-style bullets ── */
function IndustrialCard({ project, index }: { project: IndustrialProject; index: number }) {
  return (
    <motion.article
      {...cardMotion}
      transition={{ ...cardMotion.transition, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-indigo-200 dark:border-indigo-900/70 shadow-sm hover:shadow-xl hover:shadow-indigo-500/15 transition-shadow duration-300"
    >
      <div className="relative h-32 p-4 flex flex-col justify-between overflow-hidden text-white bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600">
        {/* blueprint grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <FiBriefcase
          aria-hidden
          className="absolute -right-3 -bottom-4 w-24 h-24 text-white/15 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
        />
        <div className="relative flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-2 py-0.5">
            <FiBriefcase size={11} /> Industrial
          </span>
          <span className="text-[10px] font-semibold bg-black/20 rounded-full px-2 py-0.5 whitespace-nowrap">
            {project.period}
          </span>
        </div>
        <h3 className="relative text-lg font-bold font-josefin leading-snug drop-shadow-sm">
          {project.name}
        </h3>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <ul className="space-y-2 text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-4 flex-1">
          {project.points.map((point, j) => (
            <li key={j} className="flex gap-2">
              <FiCheck className="mt-0.5 shrink-0 text-indigo-500" size={13} />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/* ── Personal: emerald, screenshot-first card with a call-to-action link ── */
function PersonalCard({ project, index }: { project: Project; index: number }) {
  const meta = project.link ? linkMeta(project.link) : null;
  return (
    <motion.article
      {...cardMotion}
      transition={{ ...cardMotion.transition, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-900/60 shadow-sm hover:shadow-xl hover:shadow-emerald-500/15 transition-shadow duration-300"
    >
      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100 dark:from-gray-800 dark:to-emerald-950/40">
        <Image
          src={project.image}
          alt={project.name}
          width={320}
          height={160}
          className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-200 bg-white/85 dark:bg-black/60 backdrop-blur-sm border border-emerald-200 dark:border-emerald-800 rounded-full px-2 py-0.5">
          <FiCode size={11} /> Personal
        </span>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <h3 className="text-base font-bold font-josefin text-gray-900 dark:text-white mb-1.5 leading-snug">
          {project.name}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-3 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900"
            >
              {tag}
            </span>
          ))}
        </div>
        {meta ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300"
          >
            {meta.icon}
            {meta.label}
            <FiArrowUpRight className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={13} />
          </a>
        ) : (
          <span className="self-start inline-flex items-center gap-1.5 text-xs font-medium text-gray-400">
            <FiLock size={12} /> Private / copyrighted
          </span>
        )}
      </div>
    </motion.article>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const showIndustrial = filter !== "personal";
  const showPersonal = filter !== "industrial";

  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center bg-white dark:bg-black text-gray-900 dark:text-white py-16"
    >
      <div className="container max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Projects"
          subtitle="Industrial work built for enterprise clients, and personal projects built to learn and ship."
          className="mb-8"
        />

        {/* Filter tabs with a sliding highlight */}
        <div className="flex justify-center mb-10">
          <div role="tablist" className="inline-flex p-1 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`relative px-4 sm:px-5 py-1.5 text-sm font-semibold rounded-full transition-colors ${
                    active ? "text-white" : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className={`absolute inset-0 rounded-full shadow ${
                        f.key === "industrial"
                          ? "bg-gradient-to-r from-indigo-600 to-blue-600"
                          : f.key === "personal"
                          ? "bg-gradient-to-r from-emerald-600 to-teal-600"
                          : "bg-gradient-to-r from-blue-700 to-sky-600"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">
                    {f.label}
                    <span className={`ml-1.5 text-[10px] ${active ? "text-white/80" : "text-gray-400"}`}>{f.count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {showIndustrial &&
              industrialProjects.map((p, i) => <IndustrialCard key={`ind-${p.name}`} project={p} index={i} />)}
            {showPersonal &&
              projects.map((p, i) => <PersonalCard key={`per-${p.name}`} project={p} index={i} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
