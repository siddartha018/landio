"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User } from "lucide-react";
import Image from "next/image";

const stories = [
  {
    id: 1,
    title: "Emily's E-commerce Success",
    name: "Emily",
    role: "CEO of BloomTech",
    description: "Emily, the CEO of BloomTech, transformed their marketing efforts using AI-powered tools. This shift resulted in a 60% increase in ROI and a 45% improvement in customer personalization, leading to a surge in brand loyalty",
    stats: [
      { value: "70%", label: "growth in sales" },
      { value: "50%", label: "rise in engagement" },
    ],
    quote: "They grasped our pain points, knew exactly who we needed to reach, and helped us stand out. Their solutions delivered real, impactful results!",
    image: "/cofounder.jpg", // Placeholder, user can replace
  },
  {
    id: 2,
    title: "Mark's SaaS Scaling",
    name: "Mark",
    role: "Founder of DevScale",
    description: "Mark utilized our automated outreach strategies to connect with enterprise clients. Within three months, his pipeline grew 3x, securing key partnerships that were previously out of reach.",
    stats: [
      { value: "3x", label: "pipeline growth" },
      { value: "40%", label: "conversion rate" },
    ],
    quote: "The insights provided were a game changer. We stopped guessing and started closing deals with confidence.",
    image: "/cofounder.jpg",
  },
  {
    id: 3,
    title: "Sarah's Brand Evolution",
    name: "Sarah",
    role: "CMO at StyleHue",
    description: "Sarah leveraged our creative analytics to refine their brand messaging. The campaign resonated deeply with their core audience, driving record-breaking social engagement.",
    stats: [
      { value: "200%", label: "social reach" },
      { value: "85%", label: "positive sentiment" },
    ],
    quote: "We finally understand our audience. The data-driven approach gave us the clarity we needed to innovate.",
    image: "/cofounder.jpg",
  },
];

export default function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // We want to show 3 cards: active, next, next-next.
  // Actually, a stack usually shows the top card and peeking cards behind.
  // Let's just map all and handle position based on index relative to active.

  return (
    <section className="w-full bg-black py-24 px-4 overflow-hidden relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 mb-6">
            <User className="w-3 h-3 text-zinc-400" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">
              Our Clients
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-medium text-white mb-4 tracking-tight">
            Success Stories to <span className="font-serif italic text-zinc-400">Inspire</span>
          </h2>
          <p className="text-zinc-400 text-lg font-light tracking-wide">
            Discover how businesses and creators achieve results
          </p>
        </div>

        {/* Stacked Cards */}
        <div className="relative w-full max-w-4xl mx-auto h-[550px] md:h-[650px] mt-20">
          <AnimatePresence mode="popLayout">
            {stories.map((story, index) => {
              // Calculate relative position in the loop
              // For 3 cards: 0, 1, 2
              // If active is 0: 0 is front, 1 is behind, 2 is behind that
              // If active is 1: 1 is front, 2 is behind, 0 is behind that (cyclic)
              
              const offset = (index - activeIndex + stories.length) % stories.length;
              
              // We show all 3 but styled differently
              if (offset > 2) return null; 

              const isFront = offset === 0;
              
              // Stack logic: moves UP and scales DOWN
              // Front: y=0, scale=1, z=30
              // Back 1: y=-40, scale=0.95, z=20
              // Back 2: y=-80, scale=0.9, z=10
              
              const yOffset = -offset * 45; // Increased spacing slightly
              const scale = 1 - offset * 0.06;
              const zIndex = 30 - offset;
              // Increased opacity for back cards to match the image "stack" visibility
              const opacity = Math.max(0.2, 1 - offset * 0.3); 

              return (
                <motion.div
                  key={story.id}
                  initial={false}
                  animate={{
                    opacity: opacity,
                    scale: scale,
                    y: yOffset,
                    zIndex: zIndex,
                    filter: isFront ? "blur(0px)" : "blur(1px)",
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute top-0 left-0 right-0 mx-auto w-full bg-[#0A0A0A] border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
                  style={{ 
                    transformOrigin: "top center",
                  }}
                >
                    {/* Card Header Bar (visible in stack) */}
                    <div className="flex items-center justify-between px-8 pt-6 pb-2">
                        {/* User Icon with Checkmark look */}
                        <div className="relative">
                             <User className="w-5 h-5 text-zinc-400" />
                             <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-[1px]">
                                 <div className="w-2 h-2 bg-white rounded-full flex items-center justify-center">
                                    <svg width="4" height="3" viewBox="0 0 4 3" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M0.5 1.5L1.5 2.5L3.5 0.5" stroke="black" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                 </div>
                             </div>
                        </div>

                        {/* Dots Menu */}
                        <div className="flex gap-1.5">
                             <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                             <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                             <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                        </div>
                    </div>
                    
                    <div className="w-full h-[1px] bg-zinc-900 mb-6" />

                    {/* Card Content */}
                    <div className="flex flex-col md:flex-row h-full min-h-[450px]">
                        {/* Left Content */}
                        <div className="flex-1 px-8 md:px-10 pb-10 flex flex-col justify-between relative">
                            
                            <div>
                                <h3 className="text-2xl md:text-3xl font-medium text-white mb-4">
                                    {story.title}
                                </h3>
                                <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8 font-light">
                                    {story.description}
                                </p>

                                <div className="flex gap-6">
                                    {story.stats.map((stat, i) => (
                                        <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 min-w-[120px]">
                                            <div className="text-2xl md:text-3xl font-medium text-white mb-1">
                                                {stat.value}
                                            </div>
                                            <div className="text-xs text-zinc-400">
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="w-full md:w-[400px] relative h-[300px] md:h-auto">
                            <Image
                                src={story.image}
                                alt={story.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#0A0A0A]/80 md:to-[#0A0A0A]" />
                             <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent md:hidden" />
                        </div>
                    </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        
        {/* Quote Section for Active Story */}
         <div className="mt-8 text-center max-w-3xl mx-auto h-32 flex items-center justify-center">
             <AnimatePresence mode="wait">
                <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                >
                    <p className="text-xl md:text-2xl text-zinc-400 font-light">
                        "{stories[activeIndex].id === 1 ? (
                            <>
                                They grasped our <span className="font-serif italic text-white">pain points</span>, knew exactly who we needed to reach, and helped us stand out. Their solutions delivered real, <span className="font-serif italic text-white">impactful results!</span>
                            </>
                        ) : (
                            stories[activeIndex].quote
                        )}"
                    </p>
                </motion.div>
             </AnimatePresence>
         </div>

         {/* Dots */}
         <div className="flex justify-center gap-3 mt-8">
             {stories.map((_, i) => (
                 <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                        i === activeIndex ? "bg-white" : "bg-zinc-800 hover:bg-zinc-700"
                    }`}
                 />
             ))}
         </div>

      </div>
    </section>
  );
}

