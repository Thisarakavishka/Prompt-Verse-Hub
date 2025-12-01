"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ArrowDown, Zap } from "lucide-react";
import PromptShowcaseCard from "./PromptShowcaseCard";
import Link from "next/link";
import Image from "next/image";

// --- PREMIUM ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger items by 0.1s (Perfect rhythm)
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" }, // Blur effect for premium feel
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const imageRevealVariants = {
  hidden: { opacity: 0, scale: 0.95, rotate: -2 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, ease: "circOut" as const, delay: 0.2 },
  },
};

export default function HeroSection() {
  const headlineText = "Where Creativity Gets a Kickstart.";
  const paragraphText =
    "Stop guessing. Browse thousands of community-tested prompts to create stunning AI art. Find your inspiration, then share your own.";

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight * 0.9,
      behavior: "smooth",
    });
  };

  return (
    <motion.section
      className="relative w-full max-w-6xl mx-auto p-4 flex flex-col justify-start pt-10 md:pt-20"
      style={{ minHeight: "calc(100vh - 7rem)" }}
      initial="hidden"
      animate="visible"
    >
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute right-0 top-0 -z-10 h-[300px] w-[300px] rounded-full bg-orange-400/20 blur-[100px]"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* --- Left Side: Text Content --- */}
        <motion.div
          className="flex flex-col items-center lg:items-start text-center lg:text-left z-10"
          variants={containerVariants}
        >
          {/* Headline - Word by Word Animation */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
            {headlineText.split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={itemVariants} // Applies the blur/fade to each word
                className={word.includes("Kickstart") ? "text-orange-600" : ""}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Paragraph */}
          <motion.p
            className="text-lg md:text-xl text-neutral-600 max-w-lg leading-relaxed"
            variants={itemVariants}
          >
            {paragraphText}
          </motion.p>

          {/* Buttons Group */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            variants={itemVariants}
          >
            <Link
              href="/explore"
              className="flex items-center justify-center gap-2 bg-neutral-900 text-white px-8 py-4 rounded-full font-medium hover:bg-neutral-800 hover:scale-105 transition-all shadow-xl shadow-neutral-900/20"
            >
              Start Exploring <ArrowRight size={18} />
            </Link>
            <button
              onClick={handleScrollDown}
              className="flex items-center justify-center gap-2 bg-white text-neutral-600 border border-neutral-200 px-8 py-4 rounded-full font-medium hover:bg-neutral-50 hover:border-neutral-300 transition-all"
            >
              How it works
            </button>
          </motion.div>
        </motion.div>

        {/* --- Right Side: The "Hero Composition" --- */}
        <div className="relative hidden lg:block h-[500px] w-full">
          {/* Main Art Image */}
          <motion.div
            className="absolute top-0 right-0 w-4/5 h-full rounded-[2rem] overflow-hidden shadow-2xl shadow-orange-500/20 border-4 border-white rotate-3"
            variants={imageRevealVariants}
          >
            <Image
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
              alt="AI Generated Art Example"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </motion.div>

          {/* Top Left Card */}
          <motion.div
            className="absolute top-12 -left-15 z-30"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <PromptShowcaseCard
              icon={<Zap className="text-yellow-500" />}
              title="Cinematic Lighting"
              prompt="Volumetric fog, rim light..."
              className="shadow-2xl !w-64 backdrop-blur-xl bg-white/90"
            />
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div
            className="absolute bottom-12 left-0 z-20"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <PromptShowcaseCard
              icon={<Sparkles className="text-orange-500" />}
              title="Abstract Liquid 3D"
              prompt="Fluid simulation, iridescent..."
              className="shadow-2xl !w-72 backdrop-blur-xl bg-white/90"
            />
          </motion.div>

          <div className="absolute -bottom-10 -right-10 -z-10 w-64 h-64 bg-blue-400/20 rounded-full blur-[80px]"></div>
        </div>
      </div>

      {/* --- Scroll Indicator --- */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 text-neutral-400 hover:text-neutral-900 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </motion.section>
  );
}
