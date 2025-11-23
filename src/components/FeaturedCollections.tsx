"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

// --- Data for the Collections ---
const collections = [
  {
    id: 1,
    title: "Photorealism",
    count: "120+ Prompts",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop", 
    className: "md:col-span-1 md:row-span-2", 
  },
  {
    id: 2,
    title: "Cyberpunk Worlds",
    count: "85+ Prompts",
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1000&auto=format&fit=crop", 
    className: "md:col-span-2 md:row-span-1", 
  },
  {
    id: 3,
    title: "3D Characters",
    count: "40+ Prompts",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop", 
    className: "md:col-span-1 md:row-span-1", 
  },
  {
    id: 4,
    title: "Anime & Manga",
    count: "200+ Prompts",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1000&auto=format&fit=crop", 
    className: "md:col-span-1 md:row-span-1", 
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturedCollections() {
  return (
    // CHANGED HERE: Reduced top padding significantly
    // Was: py-12 md:py-20
    // Now: pt-2 pb-12 md:pt-4 md:pb-20
    <section className="w-full max-w-6xl mx-auto px-4 pt-2 pb-12 md:pt-4 md:pb-20">
      
      {/* Section Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Curated Collections
          </h2>
          <p className="mt-2 text-neutral-500 text-lg">
            Hand-picked styles to jumpstart your next creation.
          </p>
        </div>
        
        {/* Desktop Button */}
        <Link 
          href="/explore"
          className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-neutral-900 rounded-full hover:bg-neutral-800 hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View all categories <ArrowRight size={16} />
        </Link>
      </div>

      {/* Bento Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[240px]"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {collections.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            className={`relative group overflow-hidden rounded-3xl cursor-pointer ${item.className}`}
          >
            {/* Background Image */}
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

            {/* Content Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
              <div className="self-end opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full">
                  <ArrowUpRight size={20} className="text-white" />
                </div>
              </div>
              
              <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-xs font-medium text-white/80 uppercase tracking-wider mb-1">
                  {item.count}
                </p>
                <h3 className="text-2xl font-bold leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile Footer Link */}
      <div className="md:hidden text-center mt-8">
        <Link
          href="/explore"
          className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white bg-neutral-900 rounded-full hover:bg-neutral-800 transition-colors"
        >
          View All Categories
        </Link>
      </div>
    </section>
  );
}