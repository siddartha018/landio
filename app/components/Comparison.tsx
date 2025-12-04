import React from 'react';
import { Check, X, Globe, LayoutTemplate, Rocket } from 'lucide-react';
import Image from 'next/image';

export default function Comparison() {
  return (
    <section className="w-full bg-black py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 mb-8">
            <Globe className="w-3 h-3 text-white" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">Comparison</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-medium text-white mb-6 tracking-tight">
            More Than a Template. <span className="font-serif italic text-zinc-400">More Than a Boilerplate.</span>
          </h2>
          
          <p className="text-zinc-400 text-lg font-light tracking-wide max-w-2xl mx-auto">
            How Supercharge.cx compares to typical options in the market
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Card 1: UI Templates */}
          <div className="bg-[#0A0A0A] border border-zinc-900/50 rounded-3xl p-8 space-y-6 opacity-60 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3 mb-4">
                <LayoutTemplate className="w-6 h-6 text-zinc-500" />
                <h3 className="text-xl font-medium text-zinc-300">UI Templates</h3>
            </div>
            <div className="space-y-4">
                {[
                    "Great for screens and visuals",
                    "No backend patterns",
                    "No security or scalability",
                    "Good for demos, not production"
                ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                        <X className="w-5 h-5 text-zinc-700 mt-0.5" />
                        <span className="text-zinc-500 text-sm">{item}</span>
                    </div>
                ))}
            </div>
            <div className="pt-4 border-t border-zinc-900">
                <p className="text-sm text-zinc-600 italic">Limited foundation for serious products</p>
            </div>
          </div>

          {/* Card 2: SaaS Starters */}
          <div className="bg-[#0A0A0A] border border-zinc-900/50 rounded-3xl p-8 space-y-6 opacity-80 hover:opacity-100 transition-opacity">
             <div className="flex items-center gap-3 mb-4">
                <Rocket className="w-6 h-6 text-zinc-400" />
                <h3 className="text-xl font-medium text-zinc-300">SaaS Starters</h3>
            </div>
             <div className="space-y-4">
                {[
                    "Basic auth and CRUD",
                    "Missing serious security",
                    "No caching or resilience",
                    "Often require rewrite at Series A"
                ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 flex items-center justify-center rounded-full bg-zinc-800/50">
                           <span className="text-zinc-500 text-xs">~</span>
                        </div>
                        <span className="text-zinc-400 text-sm">{item}</span>
                    </div>
                ))}
            </div>
            <div className="pt-4 border-t border-zinc-900">
                <p className="text-sm text-zinc-500 italic">Quick start, but won't scale with your ambitions</p>
            </div>
          </div>

          {/* Card 3: Supercharge.cx */}
          <div className="bg-zinc-900/20 border border-blue-500/20 rounded-3xl p-8 space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5 z-0" />
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                    {/* Ideally logo here */}
                     <h3 className="text-xl font-medium text-white">Supercharge.cx</h3>
                     <span className="text-[10px] bg-blue-500 text-white px-2 py-1 rounded-full font-medium">RECOMMENDED</span>
                </div>
                
                <div className="space-y-4">
                    {[
                        "Enterprise security baked in",
                        "Performance & Caching included",
                        "Resilience & Observability ready",
                        "Designed for long-term scale"
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-blue-400 mt-0.5" />
                            <span className="text-zinc-200 text-sm">{item}</span>
                        </div>
                    ))}
                </div>
                <div className="pt-6 mt-2 border-t border-white/5">
                    <p className="text-sm text-blue-200/80 font-medium">✨ The only platform built for the long haul</p>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
