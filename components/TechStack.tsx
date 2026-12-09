"use client";

import { motion } from "framer-motion";
import { Camera, Database, Network, type LucideIcon } from "lucide-react";

type StackItem = { name: string; icon?: string; Icon?: LucideIcon };

// Matches the Technical Skills section of the resume.
const stacks: { title: string; items: StackItem[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", icon: "python" },
      { name: "C++", icon: "cplusplus" },
      { name: "Java", icon: "java" },
      { name: "SQL", Icon: Database },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "React", icon: "react" },
      { name: "OpenCV", icon: "opencv" },
      { name: "MediaPipe", icon: "google" },
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MS SQL Server", icon: "microsoftsqlserver" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: "git" },
      { name: "Docker", icon: "docker" },
      { name: "REST APIs", Icon: Network },
      { name: "GoPro API", Icon: Camera },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech"
      className="relative py-20 md:py-24 max-w-7xl mx-auto px-6 overflow-hidden"
    >
      {/* Edge glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-[-120px] left-0 w-full h-[220px]
                     bg-gradient-to-r from-cyan-400/10 via-transparent to-cyan-400/10
                     blur-[140px]"
        />
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-10 md:mb-14 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-rose-400">
          Tech Stack
        </h2>

        <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-rose-400 to-cyan-400 rounded-full" />
      </motion.div>

      {/* Grid */}
        <div
        className="
            relative z-10
            grid grid-cols-1
            md:grid-cols-2
            gap-6 md:gap-10
        "
        >
        {stacks.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="
              rounded-3xl
              border border-white/10
              bg-neutral-900/60 backdrop-blur
              p-6 sm:p-7
              hover:border-rose-400/40
              hover:-translate-y-1
              transition-all
            "
          >
            <h3 className="text-lg font-medium text-cyan-400 mb-8">
              {group.title}
            </h3>

            <div className="grid grid-cols-3 gap-y-6 sm:gap-y-8 gap-x-3 sm:gap-x-4">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="
                    group flex flex-col items-center gap-2
                    text-neutral-400
                    hover:text-rose-400
                    transition
                  "
                >
                  {item.Icon ? (
                    <item.Icon
                      aria-hidden
                      strokeWidth={1.5}
                      className="
                        w-9 h-9 sm:w-11 sm:h-11
                        text-cyan-400
                        opacity-75
                        group-hover:opacity-100
                        transition
                      "
                    />
                  ) : (
                    <img
                      src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${item.icon}/${item.icon}-original.svg`}
                      alt=""
                      className="
                        w-9 h-9 sm:w-11 sm:h-11
                        opacity-75
                        group-hover:opacity-100
                        transition
                      "
                    />
                  )}
                  <span className="text-xs tracking-wide text-center">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
