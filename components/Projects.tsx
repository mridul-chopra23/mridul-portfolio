"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import {
  Cpu,
  Camera,
  Brain,
} from "lucide-react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28 max-w-6xl mx-auto px-6"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 md:mb-20"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-neutral-400 mb-3">
          Selected Work
        </p>

        <h2 className="text-4xl md:text-5xl font-semibold text-rose-400">
          Projects I’m Proud Of
        </h2>

        <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-rose-400 to-cyan-400 rounded-full" />
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        <ProjectCard
          title="LLM Inference Engine"
          tech="C++20 · Multithreading · CMake · Python"
          icon={Cpu}
          description="Built a CPU-only TinyLlama 1.1B inference engine matching Hugging Face output, raising throughput 18× (1.2 → 21 tokens/s) and reaching 90% of llama2.c speed without fast-math (3× faster on small models) by implementing KV-cached attention, RoPE, BPE tokenization, split matmul accumulators, and a custom thread pool from scratch."
        />

        <ProjectCard
          title="On-Camera Whiteboard"
          tech="Python · OpenCV · MediaPipe · NumPy"
          icon={Camera}
          description="Built a touch-free webcam whiteboard with draw, erase, and clear controls, sustaining 30 FPS across 3 hand poses by tracking 21 hand landmarks with MediaPipe and blending a separate NumPy drawing layer onto live OpenCV video."
        />

        <ProjectCard
          title="Chess Puzzle Solver"
          tech="Python · Minimax · Alpha-Beta"
          icon={Brain}
          description="Built a tactical chess puzzle solver for real board positions, solving 75+ Lichess puzzles while cutting execution time by 30% by pairing a FEN-based move generator with Minimax search, Alpha-Beta pruning, and search caching."
        />
      </div>
    </section>
  );
}
