import React from 'react';
import { Check, X, Layers, Globe } from 'lucide-react';
import Image from 'next/image';

export default function Comparison() {
  return (
    <section className="w-full bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 mb-8">
            <Globe className="w-3 h-3 text-white" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">Comparison</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-medium text-white mb-6 tracking-tight">
            Why Choose Us <span className="font-serif italic text-zinc-400">Over Others</span>
          </h2>
          
          <p className="text-zinc-400 text-lg font-light tracking-wide">
            See how we compare against others in performance, growth
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Landio Card */}
          <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-center items-center gap-2 mb-8">
              <div className="relative w-36 h-9">
                <Image 
                  src="/logo.svg" 
                  alt="Landio Logo" 
                  fill
                  className="object-contain"
                />
              </div>
    
            </div>

            {/* Card Content */}
            <div className="bg-[#0A0A0A] border border-zinc-800 rounded-3xl p-8 space-y-8">
              {[
                "Fast setup with ready AI workflows",
                "Built to grow and adapt with you",
                "Real-time, AI-powered analytics",
                "Automates tasks, reducing overhead",
                "Expert support + AI guidance"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="mt-1 flex-shrink-0">
                    <Check className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-zinc-300 font-light tracking-wide text-lg group-hover:text-white transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Others Card */}
          <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-center items-center gap-2 mb-8">
              <Layers className="w-6 h-6 text-zinc-200" strokeWidth={1.5} />
              <span className="text-2xl font-serif italic text-zinc-400">Others</span>
            </div>

            {/* Card Content */}
            <div className="bg-[#0A0A0A] border border-zinc-900/50 rounded-3xl p-8 space-y-8 opacity-80">
              {[
                "Slower execution and manual setup",
                "Requires manual updates as you scale",
                "Limited or delayed reporting",
                "Higher labor costs, less automation",
                "Generic support or none at all"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="mt-1 flex-shrink-0">
                    <X className="w-5 h-5 text-zinc-600" strokeWidth={2.5} />
                  </div>
                  <span className="text-zinc-500 font-light tracking-wide text-lg group-hover:text-zinc-400 transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

