"use client";

import Link from "next/link";
import { Code, Menu, X } from "lucide-react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";

// --- NavLink Component (Simplified for clarity - removing unused delay prop) ---
const NavLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => {
  return (
    <motion.div className="relative">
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

// --- Main Navbar Component ---
export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (typeof previous === "number") {
      if (latest > previous && latest > 150) {
        setHidden(true);
        setIsMobileMenuOpen(false); // Close menu when hiding navbar
      } else {
        setHidden(false);
      }
    } else {
      setHidden(false);
    }
  });

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3, ease: "easeOut" as const },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" as const },
    },
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0.8 },
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full max-w-6xl mx-auto p-4 fixed top-0 left-0 right-0 z-40"
    >
      {/* --- THIS NAV IS NOW RESPONSIVE --- */}
      <nav className="relative flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between md:justify-normal bg-white/70 backdrop-blur-md rounded-full py-3 px-6 shadow-lg shadow-neutral-500/05 border border-neutral-200">
        {/* Left: Logo */}
        <div className="flex items-center justify-start">
          {" "}
          {/* Always justify-start */}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link href="/" className="flex items-center gap-2">
              <Code className="text-black" />
              <span className="font-bold text-lg text-neutral-900">
                PROMPT-VERSE
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Center: Nav Links (Hidden on mobile, centered grid item on desktop) */}
        <div className="hidden md:flex items-center justify-center gap-6">
          <NavLink href="/explore">Explore</NavLink>
          <NavLink href="/guides">Guides</NavLink>
          <NavLink href="/about">About</NavLink>
        </div>

        {/* Right: Mobile Menu Button OR Desktop Dot */}
        <div className="flex items-center justify-end">
          {" "}
          {/* Always justify-end */}
          {/* Mobile Menu Button */}
          <motion.button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-full hover:bg-neutral-100 transition-colors" // Only show on mobile
            aria-label="Toggle menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="x-icon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={20} className="text-neutral-600" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu-icon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={20} className="text-neutral-600" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
          {/* Bouncing dot for desktop only */}
          <motion.div
            className="hidden md:flex items-center justify-center w-10 h-10" // Hidden on mobile
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div
              className="w-3 h-3 bg-black rounded-full"
              animate={{ y: ["30%", "-50%", "30%"] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            // Added z-30 to be below header but above content
            className="md:hidden mt-2 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-neutral-200 z-30"
          >
            <nav className="flex flex-col gap-4">
              <Link
                href="/explore"
                className="font-medium p-2 hover:bg-neutral-100 rounded"
                onClick={toggleMobileMenu}
              >
                Explore
              </Link>
              <Link
                href="/guides"
                className="font-medium p-2 hover:bg-neutral-100 rounded"
                onClick={toggleMobileMenu}
              >
                Guides
              </Link>
              <Link
                href="/about"
                className="font-medium p-2 hover:bg-neutral-100 rounded"
                onClick={toggleMobileMenu}
              >
                About
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
