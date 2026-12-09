"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Developer",
    company: "Go2Kin",
    period: "Aug 2026 – Nov 2026",
    tech: ["React", "FastAPI", "Python", "Git"],
    highlights: [
      "Replaced a biomechanics lab’s Tkinter motion-capture app (4 GoPros) with a React app. It shows each step live: calibrating, finding the origin and running Pose2Sim. Researchers no longer have to read logs.",
      "Cut camera steps per session (start, stop, download) by 30%. Commands now go to all 4 cameras at once with asyncio.gather.",
      "Ended UI freezes by moving Pose2Sim to a background worker.",
      "Added live battery levels for each camera by polling the GoPro status API. Researchers can swap a low battery between takes instead of losing a recording mid-session.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 max-w-6xl mx-auto px-6 overflow-hidden"
    >
      {/* Edge glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-0 w-full h-[180px]
                     bg-gradient-to-r from-rose-400/10 via-transparent to-cyan-400/10
                     blur-[140px]"
        />
      </div>

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 md:mb-20 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-rose-400">
          Experience
        </h2>

        <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-rose-400 to-cyan-400 rounded-full" />
      </motion.div>

      {/* Experience List */}
      <div className="relative z-10 space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={`${exp.company}-${exp.period}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="
              relative rounded-3xl
              border border-white/10
              bg-neutral-900/60 backdrop-blur
              p-6 sm:p-8 md:p-10
              hover:border-rose-400/40
              transition-all
            "
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div className="flex items-start gap-4">
                <div
                  className="
                    relative flex items-center justify-center shrink-0
                    w-12 h-12 rounded-2xl
                    bg-gradient-to-br from-rose-400/20 to-cyan-400/20
                    text-rose-400
                  "
                >
                  <Briefcase size={22} />
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-cyan-400 font-medium">{exp.company}</p>
                </div>
              </div>

              <span className="text-sm uppercase tracking-widest text-neutral-400 md:text-right">
                {exp.period}
              </span>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {exp.tech.map((item) => (
                <span
                  key={item}
                  className="
                    px-3 py-1 rounded-full text-xs
                    border border-white/10 bg-white/5
                    text-cyan-400
                  "
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-3 text-neutral-300 text-sm md:text-base leading-relaxed">
              {exp.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose-400 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
