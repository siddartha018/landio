"use client";
import React from "react";
import Image from "next/image";
import { Heart } from "lucide-react";

const reviews = [
  {
    name: "Daniel Kim",
    role: "Operations Lead at Flowbyte",
    image: "/cofounder.jpg", // Using placeholder, ideally would have specific images
    quote: "Truly impressive. The AI assistant is fast, accurate, and blends into our daily ops without friction.",
  },
  {
    name: "Priya Mehra",
    role: "CTO at Brightstack Labs",
    image: "/cofounder.jpg",
    quote: "Game-changer. Automation flows run flawlessly. Our team now focuses only on what really matters.",
  },
  {
    name: "Elena Rodriguez",
    role: "Product Manager at Nexora",
    image: "/cofounder.jpg",
    quote: "Smooth setup. Their system replaced three tools. We saw improvements in just the first week.",
  },
  {
    name: "Marcus Thompson",
    role: "Marketing Director at OrbitShift Director",
    image: "/cofounder.jpg",
    quote: "Surprisingly simple. The AI adapts quickly. Our campaigns are now running 2x more efficiently.",
  },
  {
    name: "Sarah Wong",
    role: "Analytics Manager at Corelink",
    image: "/cofounder.jpg",
    quote: "Huge time-saver. Data is better organized. The insights we get now are actionable and fast.",
  },
  {
    name: "Ravi Shah",
    role: "COO at PixelNest Solutions",
    image: "/cofounder.jpg",
    quote: "Very intuitive. No fluff, just performance. Our internal processes finally feel under control.",
  },
];

const companies = [
  "Opal",
  "Dune",
  "Oasis",
  "Asterisk",
  "Cooks",
  "Opal",
  "Dune",
  "Oasis",
  "Asterisk",
  "Cooks",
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
            Hear from real users who achieved success with our automation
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
                  {/* Ideally we use real images, but for now we use a colored placeholder if image fails or generic */}
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-800" />
                 {/* Using Next.js Image if available, otherwise fallback */}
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

