import React from 'react';
import { Shield, Zap, Server, Lock, Fingerprint, RefreshCcw } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "11-Layer Security Stack",
      description: "Most stacks stop at 2-3 layers. We provide dual auth models, HMAC signing, and advanced rate limiting.",
      icon: <Shield className="w-6 h-6 text-blue-400" />,
      stat: "Top 3% Security"
    },
    {
      title: "Dual Gateway Architecture",
      description: "Flexible BFF + Direct API paths. Feature-based modular design that scales with your codebase.",
      icon: <Server className="w-6 h-6 text-blue-400" />,
      stat: "Modular Design"
    },
    {
      title: "Millisecond Performance",
      description: "Tuned for low latency. Backend responses in ~50ms, initial page load in 0.4s.",
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      stat: "97/100 Perf Score"
    },
    {
      title: "Strict Type Safety",
      description: "Full-stack TypeScript with optimized SSR hydration using React Query.",
      icon: <Lock className="w-6 h-6 text-blue-400" />,
      stat: "100% Typed"
    },
    {
      title: "Auth & Identity",
      description: "Full API key lifecycle management, browser + server auth sessions, and abuse protection.",
      icon: <Fingerprint className="w-6 h-6 text-blue-400" />,
      stat: "Auth Ready"
    },
    {
      title: "Resilience Patterns",
      description: "Circuit breakers, retry policies, and request deduplication to handle failures gracefully.",
      icon: <RefreshCcw className="w-6 h-6 text-blue-400" />,
      stat: "99.99% Uptime"
    }
  ];

  return (
    <section className="bg-black py-24 text-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-24 text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-xs font-medium tracking-wider text-zinc-300 uppercase">Technical Specs</span>
          </div>

          {/* Main Title */}
          <h2 className="mb-4 text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
            Security and Architecture <br />
            <span className="font-serif italic text-zinc-400">Serious Enough for Enterprise</span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
             Security that belongs in boardroom conversations, not just tech chats.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/20 p-8 transition-all hover:border-zinc-700 hover:bg-zinc-900/40"
            >
              <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] uppercase font-medium tracking-wider text-zinc-500 bg-zinc-900/50 px-2 py-1 rounded border border-zinc-800">
                    {feature.stat}
                  </span>
              </div>

              <h3 className="mb-3 text-xl font-medium text-white">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
