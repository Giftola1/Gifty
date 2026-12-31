
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
    {
  number: "01",
  name: "Mo Fashionz",
  category: "FASHION · DESIGNER PORTFOLIO",
  description:
    "A creative portfolio website for a fashion designer, designed to showcase her craftsmanship, sketches and finished outfits through an elegant, editorial-inspired experience.",
  stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
  image: "/images/mofashionz.png",
  live: "https://mo-fashionz.vercel.app/",
  year: "2026",
},

  {
    number: "02",
    name: "Cleaneasyservice",
    category: "BUSINESS · WEB DEVELOPMENT",
    description:
      "A modern business website created to showcase cleaning and TV mounting services, communicate the brand and make customer enquiries easier.",
    stack: ["React", "Tailwind CSS", "Framer Motion", "EmailJS"],
    image: "/images/cleaneasy.png",
    live: "https://cleaneasyservice.co.uk/",
    year: "2026",
  },

  {
    number: "03",
    name: "RayApartment",
    category: "HOSPITALITY · WEB DEVELOPMENT",
    description:
      "A hotel booking website designed to make discovering properties and exploring accommodation options simple and engaging.",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "/images/rayapartment.png",
    live: "https://ray-apartment.vercel.app/",
    year: "2024",
  },

];

function ProjectPreview({ project }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-[#252521]/10 bg-[#F2EEE5]">
      {/* Fallback appears if the screenshot cannot load */}
      <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12">
        <span className="text-xs tracking-[0.3em] text-[#77766F]">
          {project.name.toUpperCase()}
        </span>
        <span className="font-serif italic text-3xl md:text-5xl text-[#C9A6A2]">
          Digital experience.
        </span>
        <span className="text-[9px] tracking-[0.2em] text-[#77766F]">
          WEBSITE PREVIEW
        </span>
      </div>

      <img
        src={project.image}
        alt={`${project.name} website preview`}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
        className="relative z-[1] w-full h-full object-contain transition-transform duration-700"
      />

      <div className="absolute inset-0 z-[2] border-[10px] border-[#F2EEE5]/10 pointer-events-none" />

      <span className="absolute z-[3] top-5 left-5 bg-[#F2EEE5] text-[#252521] px-4 py-2 text-[9px] tracking-[0.2em]">
        PROJECT {project.number}
      </span>

      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name}`}
          className="absolute z-[3] bottom-5 right-5 w-12 h-12 rounded-full bg-[#F2EEE5] flex items-center justify-center text-[#252521] hover:bg-[#A9B99A] transition-colors"
        >
          <ExternalLink size={18} />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-[#C9A6A2] px-6 py-24 sm:px-10 md:px-12 md:py-32 lg:px-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[#252521]" />
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#252521]/65">
            02 — Selected projects
          </span>
        </div>

        <div className="mb-20 flex flex-col gap-8 md:mb-28 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-6xl leading-[0.9] tracking-tight text-[#252521] sm:text-7xl md:text-8xl lg:text-9xl">
            Made with
            <br />
            <span className="italic text-[#F2EEE5]">intention.</span>
          </h2>

          <p className="max-w-xs text-sm leading-7 text-[#252521]/70 md:pb-2">
            A selection of digital experiences I've brought to life through
            design, development and problem-solving.
          </p>
        </div>

        <div className="space-y-24 md:space-y-36">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="grid min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`min-w-0 lg:col-span-7 ${
                  index === 1 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <ProjectPreview project={project} />
              </div>

              <div
                className={`min-w-0 lg:col-span-5 ${
                  index === 1 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="mb-7 flex items-center justify-between gap-4">
                  <span className="text-[9px] tracking-[0.18em] text-[#252521]/55 sm:text-[10px]">
                    {project.category}
                  </span>
                  <span className="text-[10px] text-[#252521]/45">
                    {project.year}
                  </span>
                </div>

                <h3 className="break-words font-serif text-4xl leading-tight text-[#252521] sm:text-5xl">
                  {project.name}
                  <span className="text-[#F2EEE5]">.</span>
                </h3>

                <p className="mt-6 max-w-md text-sm leading-8 text-[#252521]/70">
                  {project.description}
                </p>

                <div className="mt-8 border-t border-[#252521]/20 pt-6">
                  <p className="mb-4 text-[9px] tracking-[0.2em] text-[#252521]/50">
                    TECHNOLOGIES
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#252521]/25 px-3 py-2 text-[10px] text-[#252521]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-3 text-xs tracking-widest text-[#252521] transition-colors hover:text-[#F2EEE5]"
                  >
                    VIEW LIVE PROJECT
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-28 flex justify-between gap-4 border-t border-[#252521]/20 pt-7 text-[9px] tracking-[0.2em] text-[#252521]/55">
          <span>SELECTED WORK / 002</span>
          <span>BUILT WITH CURIOSITY ♡</span>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full border border-[#F2EEE5]/20" />
      <div className="pointer-events-none absolute -right-24 top-[38%] h-64 w-64 rounded-full border border-dashed border-[#252521]/10" />
    </section>
  );
}
