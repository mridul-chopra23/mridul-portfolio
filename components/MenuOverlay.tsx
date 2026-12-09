"use client";

import { motion } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Contact", href: "#contact" },
];

export default function MenuOverlay({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60"
      />

      {/* Side Drawer */}
      <motion.nav
        aria-label="Primary navigation"
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="
          fixed top-0 left-0 bottom-0
          w-72 sm:w-80 max-w-[82vw]
          bg-neutral-950 will-change-transform
          border-r border-white/10
          px-8 pt-24 pb-10
          flex flex-col justify-between
          shadow-2xl
        "
      >
        <ul className="space-y-6">
          {links.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="
                  group flex items-center gap-4
                  text-2xl sm:text-3xl font-semibold
                  text-neutral-300
                  hover:text-rose-400
                  transition-colors
                "
              >
                <span className="text-xs font-mono text-cyan-400/70 group-hover:text-cyan-400">
                  0{index + 1}
                </span>
                <span>{link.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
          Mridul Chopra
        </p>
      </motion.nav>
    </div>
  );
}
