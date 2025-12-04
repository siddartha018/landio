"use client";

import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Zap, 
  Activity, 
  Code2, 
  Lock, 
  Database, 
  Cpu, 
  Server 
} from "lucide-react";

const BentoGridItem = ({ 
  className, 
  title, 
  description, 
  children 
}: { 
  className?: string; 
  title: string; 
  description: string; 
  children: React.ReactNode 
}) => {
  return (
    <div className={`bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 flex flex-col overflow-hidden relative group ${className}`}>
      <div className="h-48 w-full mb-4 relative flex items-center justify-center overflow-hidden rounded-xl bg-white/5 border border-white/5">
        {children}
      </div>
      <div className="mt-auto z-10">
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
      
      {/* Hover Effect Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};

const SecurityAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-center">
         <div className="w-48 h-48 rounded-full border border-white/5 animate-pulse" />
         <div className="w-36 h-36 rounded-full border border-blue-500/10 absolute" />
      </div>
      <div className="relative z-10 grid grid-cols-2 gap-4">
         {[Lock, ShieldCheck, Code2, Database].map((Icon, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className="p-3 bg-zinc-900/80 border border-white/10 rounded-lg backdrop-blur-sm"
            >
               <Icon className="w-5 h-5 text-blue-400" />
            </motion.div>
         ))}
      </div>
      <motion.div 
        className="absolute inset-0 bg-blue-500/5 z-0 rounded-full blur-xl"
        animate={{ scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </div>
  );
};

const PerformanceChart = () => {
  return (
     <div className="w-full h-full p-6 flex flex-col justify-center gap-3">
        <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
           <span>Response Time</span>
           <span className="text-emerald-400">~50ms</span>
        </div>
        {[100, 60, 30].map((w, i) => (
           <div key={i} className="w-full bg-zinc-900 rounded-full h-2 overflow-hidden">
              <motion.div 
                 initial={{ width: 0 }}
                 whileInView={{ width: `${w}%` }}
                 transition={{ duration: 1, delay: i * 0.2 }}
                 className={`h-full rounded-full ${i === 2 ? 'bg-emerald-500' : 'bg-zinc-700'}`}
              />
           </div>
        ))}
        <div className="flex gap-2 mt-2">
           <div className="px-2 py-1 rounded bg-zinc-900 text-[10px] text-zinc-400 border border-zinc-800">LRU Cache</div>
           <div className="px-2 py-1 rounded bg-zinc-900 text-[10px] text-zinc-400 border border-zinc-800">Edge CDN</div>
        </div>
     </div>
  );
};

const ResilienceGrid = () => {
   return (
      <div className="relative w-full h-full flex items-center justify-center">
         <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
               <motion.div 
                  key={i}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                  className="w-8 h-8 rounded bg-zinc-800 border border-white/5 flex items-center justify-center"
               >
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
               </motion.div>
            ))}
         </div>
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-32 h-32 bg-blue-500/10 blur-2xl rounded-full" />
         </div>
      </div>
   );
};

const ObservabilityTerminal = () => {
   return (
      <div className="w-full h-full bg-[#0F0F0F] font-mono text-[10px] p-4 overflow-hidden flex flex-col">
         <div className="flex gap-1.5 mb-3">
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
         </div>
         <div className="space-y-1.5 text-zinc-400 opacity-80">
            <motion.div 
               initial={{ x: -10, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.1 }}
            >
                system_check --verbose
            </motion.div>
            <motion.div 
               initial={{ x: -10, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
               className="text-emerald-500"
            >
               ✓ API Gateway: Online
            </motion.div>
            <motion.div 
               initial={{ x: -10, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.6 }}
               className="text-emerald-500"
            >
               ✓ Auth Services: Secure
            </motion.div>
             <motion.div 
               initial={{ x: -10, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.8 }}
               className="text-blue-400"
            >
               ℹ Latency: 45ms
            </motion.div>
         </div>
      </div>
   );
};

export default function Services() {
  return (
    <section className="py-24 bg-black px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="text-xs font-medium text-white uppercase tracking-wider">Architecture</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Everything Serious Products Need <span className="text-zinc-500 italic font-serif">— Already Wired In</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg">
            From security to observability, every critical system is built-in and battle-tested
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Security */}
          <BentoGridItem
            title="Security & Compliance"
            description="11 protection layers, dual auth model, HMAC signing, and API keys. Built for SOC2/GDPR readiness from day one."
            className="md:col-span-1"
          >
            <SecurityAnimation />
          </BentoGridItem>

          {/* Card 2: Performance */}
          <BentoGridItem
            title="Performance & Caching"
            description="Multi-level LRU caching (memory + per-item TTL), tag-based invalidation, and sub-second UX with optimized React Query hydration."
            className="md:col-span-2"
          >
             <div className="flex items-center justify-center h-full w-full px-12">
                <PerformanceChart />
             </div>
          </BentoGridItem>

          {/* Card 3: Resilience */}
          <BentoGridItem
            title="Resilience & Reliability"
            description="Circuit breakers, retry policies, concurrency limiting, and request deduplication to protect during traffic spikes."
            className="md:col-span-1"
          >
            <ResilienceGrid />
          </BentoGridItem>

          {/* Card 4: Observability */}
          <BentoGridItem
            title="Observability & DX"
            description="Structured logging, error tracking, and real-time metrics. Developer-friendly patterns with typed services."
            className="md:col-span-1"
          >
            <ObservabilityTerminal />
          </BentoGridItem>

          {/* Card 5: Modern Stack */}
          <BentoGridItem
            title="Modern Tech Stack"
            description="Built with Next.js 15, NestJS 11, and strict full-stack type safety. Modular design for large codebases."
            className="md:col-span-1"
          >
             <div className="flex items-center justify-center h-full w-full">
                <div className="relative">
                   <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
                   <Server className="w-16 h-16 text-white relative z-10" strokeWidth={1} />
                </div>
             </div>
          </BentoGridItem>
        </div>
      </div>
    </section>
  );
}
