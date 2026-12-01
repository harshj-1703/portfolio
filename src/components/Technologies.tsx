import Image from "next/image";
import React from "react";
import { technologies } from "../common/constants";
import Reveal from "./motion/Reveal";
import SectionHeading from "./motion/SectionHeading";

function Technologies() {
  return (
    <section
      id="technologies"
      className="flex flex-col items-center justify-center bg-gray-50 dark:bg-black text-gray-900 dark:text-white py-14"
    >
      <div className="container max-w-5xl mx-auto px-4">
        <SectionHeading title="Technologies Worked With" className="mb-8" />

        {/* Masonry-style columns keep the long AWS list from stretching its row. */}
        <div className="columns-1 md:columns-2 gap-4">
          {technologies.map((cat, i) => (
            <Reveal key={cat.category} delay={i * 0.05} className="break-inside-avoid mb-4">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/70 p-4 hover:border-blue-300 dark:hover:border-blue-800 transition-colors duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                    {cat.category}
                  </h3>
                  <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                    {cat.items.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((tech) => (
                    <a
                      key={tech.name}
                      href={tech.doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${tech.name} docs`}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 pl-1.5 pr-2.5 py-1 text-xs text-gray-700 dark:text-gray-300 hover:border-blue-400 dark:hover:border-blue-600 hover:text-blue-700 dark:hover:text-blue-300 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
                    >
                      <Image
                        src={tech.logo}
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4 transition-transform duration-200 group-hover:scale-125 group-hover:rotate-6"
                      />
                      {tech.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Technologies;
