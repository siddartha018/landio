"use client";
import React from "react";
import Image from "next/image";
import { Heart } from "lucide-react";

const reviews = [
  {
    name: "Daniel Kim",
    role: "Operations Lead at Flowbyte",
    image: "/cofounder.jpg", 
    quote: "Your app feels instant. Dashboards load fast, data refreshes smoothly, and users stay engaged.",
  },
  {
    name: "Priya Mehra",
    role: "CTO at Brightstack Labs",
    image: "/cofounder.jpg",
    quote: "Truly impressive. The architecture handles our spike traffic without a sweat. The 11-layer security gives us peace of mind.",
  },
  {
    name: "Elena Rodriguez",
    role: "Product Manager at Nexora",
    image: "/cofounder.jpg",
    quote: "Game-changer. We skipped 3 months of boilerplate setup and went straight to building core features.",
  },
  {
    name: "Marcus Thompson",
    role: "Marketing Director at OrbitShift",
    image: "/cofounder.jpg",
    quote: "Surprisingly simple to extend. The modular design meant we didn't have to fight the framework to add custom logic.",
  },
  {
    name: "Sarah Wong",
    role: "Analytics Manager at Corelink",
    image: "/cofounder.jpg",
    quote: "Huge time-saver. The built-in observability and structured logging made debugging a breeze during our beta launch.",
  },
  {
    name: "Ravi Shah",
    role: "COO at PixelNest Solutions",
    image: "/cofounder.jpg",
    quote: "Very intuitive. No fluff, just performance. Our backend response times dropped to ~50ms immediately.",
  },
];

const companies = [
  "Enzap",
  "Sparkle™",
  "Lum Labs",
  "Pulse",
  "TechTide",
  "Innovio",
  "Enzap",
  "Sparkle™",
  "Lum Labs",
  "Pulse",
];

export default function Reviews() {
  return (
    <section className="w-full bg-black py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 mb-8">
            <Heart className="w-3 h-3 text-zinc-400 fill-zinc-400" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">
              Reviews
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6 tracking-tight">
            Trusted by <span className="font-serif italic text-zinc-400">Visionaries</span>
          </h2>

          <p className="text-zinc-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
            Hear from real founders who shipped faster with Supercharge.cx
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-[#0A0A0A] border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between h-full hover:border-zinc-800 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-zinc-800">
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-800" />
                  {/* Placeholder for image */}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-200">
                    {review.name}
                  </h3>
                  <p className="text-xs text-zinc-500">{review.role}</p>
                </div>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                "{review.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Logo Marquee */}
        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />
          
          <div className="flex w-max animate-infinite-scroll">
             {/* Duplicated for infinite scroll effect */}
            {[...companies, ...companies].map((company, i) => (
              <div key={i} className="mx-8 md:mx-12 flex items-center justify-center">
                <span className="text-xl md:text-2xl font-semibold text-zinc-700 hover:text-zinc-500 transition-colors cursor-default">
                  {company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes infinite-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
