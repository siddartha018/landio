"use client";

import { motion } from "framer-motion";
import { Twitter, Facebook, Instagram, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CTA() {
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: 100, // start at bottom
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section className="relative bg-black text-white py-24 overflow-hidden flex flex-col items-center justify-center min-h-[600px]">
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute bg-white/20 rounded-full w-1 h-1"
            initial={{ x: `${particle.x}%`, y: "100%", opacity: 0 }}
            animate={{
              y: "40%", // Move towards the center/button area
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
            style={{
              left: `${particle.x}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        {/* Top Label with lines */}
        <div className="flex items-center gap-4 mb-8 text-gray-400">
          <div className="h-[1px] w-12 bg-gray-700" />
          <span className="text-sm uppercase tracking-wider font-light">
            Reach out anytime
          </span>
          <div className="h-[1px] w-12 bg-gray-700" />
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl font-medium mb-4 max-w-4xl leading-tight">
          Ready to Automate Smarter?
          <br />
          <span className="block mt-2">
            Let's <span className="font-serif italic">Build Together</span>
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-gray-400 mb-12 text-lg">
          Schedule a Call and Begin Automating
        </p>

        {/* CTA Button Area */}
        <div className="relative group mb-16">
          {/* Glow Effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-white/20 to-white/20 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-200" />
          
          {/* Bottom Glow/Light source */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-10 bg-white/30 blur-3xl rounded-full pointer-events-none" />

          <Link
            href="#"
            className="relative flex items-center gap-2 bg-black border border-white/20 px-8 py-4 rounded-lg text-white hover:bg-white/5 transition-all duration-300"
          >
            <span>Book A Free Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex gap-8 mb-12">
          <Link
            href="#"
            className="text-gray-400 hover:text-white transition-colors p-2 border border-transparent hover:border-white/10 rounded-full"
          >
            <span className="sr-only">X</span>
            {/* SVG for X logo as it's not in older lucide versions standardly or preferred specific style */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </Link>
          <Link
            href="#"
            className="text-gray-400 hover:text-white transition-colors p-2 border border-transparent hover:border-white/10 rounded-full"
          >
            <span className="sr-only">Instagram</span>
            <Instagram className="w-5 h-5" />
          </Link>
          <Link
            href="#"
            className="text-gray-400 hover:text-white transition-colors p-2 border border-transparent hover:border-white/10 rounded-full"
          >
            <span className="sr-only">Facebook</span>
            <Facebook className="w-5 h-5" />
          </Link>
        </div>

        {/* Email */}
        <a
          href="mailto:landio@support.com"
          className="text-gray-400 hover:text-white transition-colors text-sm"
        >
          landio@support.com
        </a>
      </div>
    </section>
  );
}

