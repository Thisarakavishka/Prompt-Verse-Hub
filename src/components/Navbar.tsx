"use client";

import Link from "next/link";
import { Flame, Menu, X, User as UserIcon, LogOut } from "lucide-react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { doLogout } from "@/app/actions";
import { Session } from "next-auth"; // <--- 1. IMPORT THIS

// 2. USE THE CORRECT TYPE
type NavbarProps = {
  session: Session | null;
};

export default function Navbar({ session }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (typeof previous === "number") {
      if (latest > previous && latest > 150) {
        setHidden(true);
        setIsMobileMenuOpen(false);
        setIsProfileOpen(false);
      } else {
        setHidden(false);
      }
    } else {
      setHidden(false);
    }
  });

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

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
      <nav className="relative flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between md:justify-normal bg-white/70 backdrop-blur-md rounded-full py-3 px-6 shadow-lg shadow-neutral-500/05 border border-neutral-200">
        {/* Left: Logo */}
        <div className="flex items-center justify-start">
          <Link href="/" className="flex items-center gap-2">
            <motion.div whileHover={{ scale: 1.1 }}>
              <Flame className="text-orange-500" />
            </motion.div>
            <span className="font-bold text-lg text-neutral-900">
              HOTPROMPTS
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <div className="hidden md:flex items-center justify-center gap-6">
          <Link
            href="/explore"
            className="text-sm font-medium hover:text-black"
          >
            Explore
          </Link>
          <Link href="/guides" className="text-sm font-medium hover:text-black">
            Guides
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-black">
            About
          </Link>
        </div>

        {/* Right: Auth Buttons */}
        <div className="flex items-center justify-end gap-4">
          {session?.user ? (
            <div className="hidden md:flex items-center gap-3 relative">
              {/* User Profile Trigger */}
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 pl-4 border-l border-neutral-200 hover:opacity-80 transition-opacity"
              >
                <span className="text-sm font-medium text-neutral-700">
                  {session.user.name?.split(" ")[0]}
                </span>
                {session.user.image ? (
                  <Image
                    src={session.user.image}
                    alt="User"
                    width={32}
                    height={32}
                    className="rounded-full border border-neutral-200"
                  />
                ) : (
                  <div className="w-8 h-8 bg-neutral-100 rounded-full flex items-center justify-center">
                    <UserIcon size={16} />
                  </div>
                )}
              </button>

              {/* Desktop Logout Dropdown */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-neutral-100 overflow-hidden"
                  >
                    <Link
                      href="/profile"
                      className="w-full text-left px-4 py-3 text-sm text-neutral-700 hover:bg-neutral-50 flex items-center gap-2 border-b border-neutral-100"
                      onClick={() => setIsProfileOpen(false)} // Close menu on click
                    >
                      <UserIcon size={16} /> My Profile
                    </Link>
                    <button
                      onClick={() => doLogout()}
                      className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-neutral-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/login"
                className="text-sm font-medium text-neutral-600 hover:text-black"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium bg-neutral-900 text-white px-4 py-2 rounded-full hover:bg-neutral-800 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button onClick={toggleMobileMenu} className="md:hidden p-2">
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div className="md:hidden mt-2 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-neutral-200">
            <div className="flex flex-col gap-4">
              <Link
                href="/explore"
                className="font-medium p-2 hover:bg-neutral-100 rounded"
              >
                Explore
              </Link>

              {/* If Logged In: Show Logout */}
              {session?.user ? (
                <>
                  <div className="h-px bg-neutral-100 my-1" />

                  {/* User Info Header */}
                  <div className="flex items-center gap-3 p-2 mb-2 bg-neutral-50 rounded-lg">
                    {session.user.image && (
                      <Image
                        src={session.user.image}
                        alt="User"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    )}
                    <span className="font-medium text-sm text-neutral-600">
                      {session.user.name}
                    </span>
                  </div>

                  {/* NEW: Mobile Action Links */}
                  <Link
                    href="/profile"
                    className="block font-medium p-2 text-neutral-700 hover:bg-neutral-100 rounded"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    My Profile
                  </Link>

                  <Link
                    href="/create"
                    className="block font-medium p-2 text-neutral-700 hover:bg-neutral-100 rounded"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Submit Prompt
                  </Link>

                  <button
                    onClick={() => doLogout()}
                    className="flex items-center gap-2 w-full text-left font-medium p-2 text-red-600 hover:bg-red-50 rounded mt-1"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </>
              ) : (
                /* If Not Logged In: Show Login/Register */
                <>
                  <div className="h-px bg-neutral-100 my-1" />
                  <Link
                    href="/login"
                    className="font-semibold text-neutral-900 p-2"
                  >
                    Sign In
                  </Link>
                  <Link href="/register" className="text-neutral-500 p-2">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
