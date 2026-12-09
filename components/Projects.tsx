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
        <h2 className="text-4xl md:text-5xl font-semibold text-rose-400">
          Projects
        </h2>

        <div className="mt-4 h-[2px] w-20 bg-gradient-to-r from-rose-400 to-cyan-400 rounded-full" />
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        <ProjectCard
          title="LLM Inference Engine"
          tech="C++20 · Multithreading · CMake · Python"
          icon={Cpu}
          points={[
            "Runs TinyLlama 1.1B on a CPU with no ML libraries. I wrote the whole engine from scratch in C++.",
            "Matches Hugging Face’s output. Attention with a KV cache, RoPE, the BPE tokenizer and top-p sampling are all hand-written.",
            "18× faster than my first version (1.2 → 21 tokens/s), thanks to split matmul accumulators and a custom thread pool.",
            "Reaches 90% of multithreaded llama2.c’s speed without fast-math. On small models it’s 3× faster.",
          ]}
        />

        <ProjectCard
          title="On-Camera Whiteboard"
          tech="Python · OpenCV · MediaPipe · NumPy"
          icon={Camera}
          points={[
            "A whiteboard you control with hand gestures in front of a webcam. It runs at 30 FPS.",
            "MediaPipe tracks 21 hand landmarks. Draw, erase and clear are simple rules on fingertip and joint positions, so no model training was needed.",
            "Strokes live on one NumPy canvas that’s blended onto each frame. The frame rate stays steady as the drawing grows.",
          ]}
        />

        <ProjectCard
          title="Chess Puzzle Solver"
          tech="Python · Minimax · Alpha-Beta"
          icon={Brain}
          points={[
            "Solves Lichess tactics puzzles with Minimax search and Alpha-Beta pruning.",
            "Reads puzzles in FEN format into my own board and legal move generator.",
            "A transposition table and move ordering let Alpha-Beta prune more branches, cutting solve time by 30%.",
          ]}
        />
      </div>
    </section>
  );
}
