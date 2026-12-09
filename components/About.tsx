"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-32 max-w-7xl mx-auto px-6 overflow-hidden"
    >
      {/* HORIZONTAL EDGE GLOWS */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top edge — rose */}
        <div
          className="absolute top-0 left-0 w-full h-[160px]
                     bg-gradient-to-b from-rose-400/15 to-transparent
                     blur-[120px]"
        />

        {/* Bottom edge — cyan */}
        <div
          className="absolute bottom-0 left-0 w-full h-[160px]
                     bg-gradient-to-t from-cyan-400/15 to-transparent
                     blur-[120px]"
        />
      </div>

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-12 md:mb-24 relative z-10"
      >
        <h2 className="text-4xl md:text-5xl font-semibold text-rose-400">
          About
        </h2>

        <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-rose-400 to-cyan-400 rounded-full" />
      </motion.div>

      {/* PHOTO + TEXT */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[380px_1fr] lg:grid-cols-[420px_1fr] gap-8 md:gap-12 items-start">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-[340px] sm:max-w-[380px] md:max-w-none mx-auto md:mx-0"
        >
          <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-rose-400 to-cyan-400">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-400/15 to-cyan-400/15 blur-xl" />
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-neutral-900">
              <img
                src="/me.jpg"
                alt="Portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-neutral-300 text-base sm:text-lg leading-relaxed"
        >
          <p>
            I’m an international{" "}
            <span className="text-cyan-400 font-medium">Computer Science</span>{" "}
            student at Adelaide University, graduating in July 2027. From Year 8
            to Year 12, I experimented with{" "}
            <span className="text-rose-400">video editing</span>,{" "}
            <span className="text-rose-400">graphic design</span> and{" "}
            <span className="text-rose-400">audio production</span>. That shaped
            how I think about software today: as something to understand deeply
            rather than treat as a black box.
          </p>
          <p className="mt-5">
            Outside coursework, I play{" "}
            <span className="text-cyan-400">chess</span> and solve{" "}
            <span className="text-cyan-400">Rubik’s cubes</span>. Chess got me
            interested in search algorithms, which led to my{" "}
            <span className="text-rose-400">chess puzzle solver</span>.
          </p>
          <p className="mt-5">
            I also do{" "}
            <span className="text-cyan-400">competitive programming</span>{" "}
            with the Adelaide Competitive Programming Club (ACPC), where I led
            the design team in 2025. My team placed in the{" "}
            <span className="text-rose-400">top 10 of 40</span> at AUCPL in
            2025, and I led a team of 3 to{" "}
            <span className="text-rose-400">15th place</span> at the RSP × ACPC
            contest in February 2026.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
