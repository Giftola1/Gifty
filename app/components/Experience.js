
"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Code2, Laptop } from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "Frontend Developer",
    company: "Babtech School of Technology",
    period: "2023 — 2026",
    type: "Practical & Onsite Experience",
    icon: BriefcaseBusiness,
    description:
      "Gained hands-on experience in frontend development through practical training and onsite work. Developed websites, worked with frontend technologies and strengthened my ability to turn ideas into functional and responsive user interfaces.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Frontend Development"],
  },
  {
    number: "02",
    role: "Independent & Client Projects",
    company: "Website Development",
    period: "2025 — Present",
    type: "Independent Practice",
    icon: Laptop,
    description:
      "Designed and developed websites for different purposes, combining frontend development with thoughtful design to create responsive, functional and visually engaging digital experiences.",
    projects: [
      {
        name: "RayApartment",
        detail: "Hotel booking website",
      },
      {
        name: "Cleaneasyservice",
        detail: "Business website",
      },
      {
        name: "Mo Fashionz",
        detail: "Fashion designer portfolio",
      },
    ],
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#F2EEE5] px-6 py-24 sm:px-10 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-[#252521]" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#252521]/60">
            02 — Experience
          </span>
        </div>

        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-6xl leading-[0.9] tracking-tight text-[#252521] sm:text-7xl md:text-8xl">
            Where I've
            <br />
            <span className="italic text-[#A77978]">grown.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[#252521]/65">
            A journey shaped by practical experience, independent projects
            and a continuous passion for building for the web.
          </p>
        </div>

        <div className="border-t border-[#252521]/20">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;

            return (
              <motion.article
                key={experience.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid gap-7 border-b border-[#252521]/20 py-10 md:grid-cols-12 md:gap-10 md:py-14"
              >
                <div className="flex items-start justify-between md:col-span-3 md:block">
                  <span className="text-xs tracking-[0.2em] text-[#A77978]">
                    {experience.number}
                  </span>

                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#252521]/50 md:mt-5 md:block">
                    {experience.period}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252521]/15">
                      <Icon size={17} className="text-[#A77978]" />
                    </div>

                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#252521]/50">
                      {experience.type}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-serif text-3xl text-[#252521] sm:text-4xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-sm text-[#252521]/60">
                      {experience.company}
                    </p>
                  </div>

                  <p className="mt-5 max-w-2xl text-sm leading-8 text-[#252521]/70">
                    {experience.description}
                  </p>

                  {experience.projects && (
                    <div className="mt-7 grid gap-3 sm:grid-cols-3">
                      {experience.projects.map((project, projectIndex) => (
                        <div
                          key={project.name}
                          className="border border-[#252521]/15 p-4"
                        >
                          <span className="text-[9px] tracking-[0.2em] text-[#A77978]">
                            0{projectIndex + 1}
                          </span>

                          <h4 className="mt-3 font-serif text-lg text-[#252521]">
                            {project.name}
                          </h4>

                          <p className="mt-1 text-[10px] text-[#252521]/55">
                            {project.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#252521]/20 px-3 py-2 text-[10px] text-[#252521]/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <span className="text-[9px] tracking-[0.2em] text-[#252521]/45">
            LEARNING · BUILDING · GROWING
          </span>
        </div>
      </div>
    </section>
  );
}
