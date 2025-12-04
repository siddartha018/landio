import React from "react";
import { Zap, Scaling, ShieldCheck } from "lucide-react";

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.582a.5.5 0 0 1 0 .962L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);

const features = [
  {
    title: "Launch 10× Faster",
    description: "Stop wasting months building infrastructure. Supercharge.cx includes API gateway, auth, caching, resilience patterns, and observability from day one.",
    icon: <Zap className="h-8 w-8 text-blue-500" strokeWidth={1.5} />,
  },
  {
    title: "Scale Without Rewrites",
    description:
      "Most MVPs collapse under growth. Designed with dual gateways, modular architecture, and strict type safety so you can scale confidently.",
    icon: <Scaling className="h-8 w-8 text-blue-500" strokeWidth={1.5} />,
  },
  {
    title: "Enterprise-Grade From Day Zero",
    description:
      "Investors and customers expect serious security. We provide a stack with 11+ protection layers that wouldn't look out of place in a mature enterprise.",
    icon: <ShieldCheck className="h-8 w-8 text-blue-500" strokeWidth={1.5} />,
  },
];

export default function Benefits() {
  return (
    <section className="w-full bg-black py-24 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-zinc-400 uppercase backdrop-blur-sm">
            <SparkleIcon className="h-3 w-3 text-white" />
            <span>BENEFITS</span>
          </div>
          <h2 className="mb-4 text-4xl font-medium text-white md:text-5xl lg:text-6xl">
            Why Startups Choose <span className="font-serif italic text-zinc-400">Supercharge.cx</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Launch fast, scale confidently, and impress from day one
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center text-center rounded-[2rem] border border-white/10 bg-zinc-900/30 p-8 transition-all hover:bg-zinc-900/50 hover:border-white/20"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 rounded-[2rem]" />
              
              {/* Icon Container */}
              <div className="mb-8 flex h-32 w-full items-center justify-center opacity-80 transition-opacity group-hover:opacity-100">
                <div className="p-6 rounded-full bg-white/5 border border-white/10">
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-medium text-zinc-200">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
