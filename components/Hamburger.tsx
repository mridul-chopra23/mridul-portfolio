"use client";

import { motion } from "framer-motion";

export default function Hamburger({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      onClick={onClick}
      className="fixed top-6 left-6 sm:top-8 sm:left-8 z-[60] p-2 -m-2 rounded-lg focus:outline-none"
    >
      <motion.div
        className="flex flex-col gap-2"
        animate={open ? "open" : "closed"}
      >
        <motion.span
          className="block w-8 h-[2px] bg-white"
          variants={{
            closed: { rotate: 0, y: 0 },
            open: { rotate: 45, y: 10 },
          }}
        />
        <motion.span
          className="block w-8 h-[2px] bg-white"
          variants={{
            closed: { opacity: 1 },
            open: { opacity: 0 },
          }}
        />
        <motion.span
          className="block w-8 h-[2px] bg-white"
          variants={{
            closed: { rotate: 0, y: 0 },
            open: { rotate: -45, y: -10 },
          }}
        />
      </motion.div>
    </button>
  );
}
