
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers3, Lightbulb } from "lucide-react";
import {  GraduationCap } from "lucide-react";

const strengths = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive, functional and accessible web experiences.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Creative Thinking",
    description: "Turning ideas into thoughtful designs and intuitive interfaces.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Continuous Learning",
    description: "Exploring new tools, improving my skills and staying curious.",
    icon: Layers3,
  },
];

const technologies = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git"];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#A9B99A] px-6 py-24 md:px-12">
      <div className="max-w-7xl mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#252521]" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#252521]/70">
              01 — A little about me
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-serif text-5xl md:text-7xl leading-[1.05] text-[#252521]">
                Curious mind.
                <br />
                <span className="italic text-[#F2EEE5]">Creative builder.</span>
              </h2>

              <p className="mt-8 max-w-xl text-[#252521]/75 leading-8 text-sm md:text-base">
                I'm Gift, a frontend developer who enjoys combining technology
                and creativity to build meaningful digital experiences.
                I care about how things look, how they work and how people
                experience them.
              </p>

              <p className="mt-5 max-w-xl text-[#252521]/75 leading-8 text-sm md:text-base">
                From bringing designs to life to solving problems through
                code, I'm always looking for ways to learn, experiment and
                become better at my craft.
              </p>

              <a
                href="#projects"
                className="inline-flex items-center gap-3 mt-9 text-xs tracking-widest text-[#252521] border-b border-[#252521]/40 pb-2 hover:gap-5 transition-all"
              >
                EXPLORE WHAT I BUILD <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="space-y-4">
              {strengths.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="border-b border-[#252521]/20 py-6 flex gap-5"
                  >
                    <span className="text-[10px] text-[#252521]/50 pt-1">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-medium text-[#252521]">
                          {item.title}
                        </h3>
                        <Icon size={19} className="text-[#F2EEE5]" />
                      </div>

                      <p className="text-sm text-[#252521]/65 mt-3 leading-6">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>


{/* Education */}
<div className="mt-14 border-t border-[#252521]/20 pt-8">
  <div className="mb-6 flex items-center gap-3">
    <span className="h-px w-8 bg-[#252521]/50" />
    <span className="text-[10px] uppercase tracking-[0.25em] text-[#252521]/60">
      Education & Background
    </span>
  </div>

  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h3 className="font-serif text-2xl text-[#252521]">
        Redeemer's University
      </h3>
      <p className="mt-2 text-sm text-[#252521]/70">
        B.Sc. Business Administration
      </p>
      <p className="mt-1 text-xs text-[#252521]/55">
        Undergraduate · 300 Level
      </p>
    </div>

    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#252521]/20">
      <GraduationCap size={21} className="text-[#252521]" />
    </div>
  </div>

  <p className="mt-5 max-w-2xl text-sm leading-7 text-[#252521]/70">
    My academic background gives me a broader understanding of business,
    customer relationships and problem-solving — perspectives I bring
    into the digital experiences I build.
  </p>
</div>


        {/* Technology strip */}
     
{/* Skills section */}
<div className="mt-20">
  <div className="mb-10 flex items-center gap-3">
    <span className="h-px w-8 bg-[#252521]/50" />
    <span className="text-[10px] tracking-[0.25em] uppercase text-[#252521]/60">
      My technical toolkit
    </span>
  </div>

  <div className="grid gap-5 md:grid-cols-3">
    {[
      {
        number: "01",
        title: "Core Development",
        description: "Building the structure and functionality behind digital experiences.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
      },
      {
        number: "02",
        title: "Styling & Motion",
        description: "Creating responsive interfaces with thoughtful visual details.",
        skills: ["Tailwind CSS", "Framer Motion"],
      },
      {
        number: "03",
        title: "Tools & Workflow",
        description: "Managing projects and maintaining an organized development workflow.",
        skills: ["Git", "GitHub", "VS Code"],
      },
    ].map((group) => (
      <div
        key={group.number}
        className="group border border-[#252521]/15 bg-[#F2EEE5]/40 p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#F2EEE5]/70"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-serif text-3xl italic text-[#252521]/35">
            {group.number}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#829477]" />
        </div>

        <h3 className="font-serif text-2xl text-[#252521]">
          {group.title}
        </h3>

        <p className="mt-3 min-h-[60px] text-xs leading-6 text-[#252521]/65">
          {group.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#252521]/20 px-3 py-2 text-[10px] text-[#252521]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>


      </div>

      <div className="absolute -right-24 -bottom-32 w-96 h-96 rounded-full border border-[#F2EEE5]/20 pointer-events-none" />
      <div className="absolute -right-12 -bottom-20 w-72 h-72 rounded-full border border-dashed border-[#252521]/15 pointer-events-none" />
    </section>
  );
}
