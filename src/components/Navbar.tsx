"use client";

import Link from "next/link";
import { Code } from "lucide-react";
import { motion } from "framer-motion";

const itemVariants = (delay: number) => ({
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay,
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
});

const NavLink = ({
  href,
  children,
  delay,
}: {
  href: string;
  children: React.ReactNode;
  delay: number;
}) => {
  return (
    <motion.div
      variants={itemVariants(delay)}
      initial="hidden"
      animate="visible"
      className="relative"
    >
      <Link
        href={href}
        className="block text-sm font-medium text-neutral-700 hover:text-black transition-colors"
      >
        {children}
      </Link>
      <motion.div
        className="absolute bottom-[-4px] left-0 h-0.5 bg-black"
        initial={{ scaleX: 0, originX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.div>
  );
};

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-6xl mx-auto p-4 fixed top-0 left-0 right-0 z-40"
    >
      {/* 1. This is the new grid layout */}
      <nav className="relative grid grid-cols-[1fr_auto_1fr] items-center bg-white/70 backdrop-blur-md rounded-full py-3 px-6 shadow-lg shadow-neutral-500/05 border border-neutral-200">
        
        {/* Left: Logo (Column 1) */}
        <div className="flex items-center justify-start">
          <motion.div
            variants={itemVariants(0.2)}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.05 }}
          >
            <Link href="/" className="flex items-center gap-2">
              <Code className="text-black" />
              <span className="font-bold text-lg text-neutral-900">
                PROMPT-VERSE
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Center: Nav Links (Column 2) */}
        <div className="hidden md:flex items-center justify-center gap-6">
          <NavLink href="/" delay={0.3}>
            Explore
          </NavLink>
          <NavLink href="/guides" delay={0.4}>
            Guides
          </NavLink>
          <NavLink href="/about" delay={0.5}>
            About
          </NavLink>
        </div>

        {/* Right: Dot Animation (Column 3) */}
        <div className="flex items-center justify-end">
          <motion.div
            variants={itemVariants(0.6)}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center w-10 h-10"
          >
            <motion.div
              className="w-3 h-3 bg-black rounded-full"
              animate={{
                y: ["30%", "-50%", "30%"],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
}