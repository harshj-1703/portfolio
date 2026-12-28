import Image from "next/image";
import React from "react";
import Reveal from "./motion/Reveal";
import SectionHeading from "./motion/SectionHeading";

function About() {
  return (
    <section
      id="about"
      className="flex items-center justify-center bg-gray-50 dark:bg-black text-gray-900 dark:text-white py-16 min-h-screen"
    >
      <div className="container max-w-6xl mx-auto flex flex-col md:flex-row items-center px-4">
        <Reveal from="left" className="flex-shrink-0 mb-6 md:mb-0 md:mr-10">
          <Image src="/coder.gif" alt="About Me" width={208} height={208} className="w-52 h-52" />
        </Reveal>

        <div className="flex-1 text-center md:text-left">
          <SectionHeading title="About Me" className="mb-6 md:items-start md:text-left" />

          <Reveal delay={0.05}>
            <p className="text-lg md:text-xl font-light leading-relaxed">
              Jay Hind! I&apos;m <strong>Harsh Jolapara</strong>, an{" "}
              <strong>AWS Certified Solutions Architect – Associate</strong>,{" "}
              <strong>Developer – Associate</strong> and{" "}
              <strong>Cloud Practitioner</strong>, and a Software Engineer with 3 years of
              experience specializing in <strong>Full Stack Development</strong>,{" "}
              <strong>Cloud (AWS)</strong>,{" "}
              <strong>CCaaS (Amazon Connect &amp; Agentic CX Designer)</strong>, and{" "}
              <strong>AI Agent Development</strong>.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-lg md:text-xl font-light leading-relaxed mt-4">
              I hold a <strong>B.Tech in Information &amp; Communication Technology</strong> and am
              currently working at <strong>Digiclarity, LLC</strong> as a{" "}
              <strong>Software Engineer</strong>.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-lg md:text-xl font-light leading-relaxed mt-4">
              I&apos;m also a <strong>patent and copyright holder</strong> for the GetSetWork
              Application and Smart Dustbin projects.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl font-light leading-relaxed mt-4">
              Open to opportunities in Cloud, Full Stack, CCaaS, and AI-driven development.{" "}
              <a
                href="https://www.linkedin.com/in/harshjolapara/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 underline underline-offset-2 transition-colors"
              >
                Visit my LinkedIn for more details.
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
