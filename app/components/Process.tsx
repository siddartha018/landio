"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, BarChart3, Code2, Cpu, TrendingUp, Wallet, Users, Zap, ArrowRight } from "lucide-react";

// --- Icons & Small Components ---

const SparklineDown = () => (
  <svg width="100%" height="100%" viewBox="0 0 120 40" preserveAspectRatio="none" className="overflow-visible">
    <path
      d="M0,20 C20,20 20,35 40,35 C60,35 60,15 80,15 C100,15 100,30 120,30"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-zinc-600"
    />
    <path
      d="M0,20 C20,20 20,35 40,35 C60,35 60,15 80,15 C100,15 100,30 120,30 L120,40 L0,40 Z"
      fill="url(#gradientDown)"
      className="opacity-20"
    />
    <defs>
      <linearGradient id="gradientDown" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="currentColor" className="text-zinc-500" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
    </defs>
  </svg>
);

const SparklineUp = () => (
  <svg width="100%" height="100%" viewBox="0 0 120 40" preserveAspectRatio="none" className="overflow-visible">
    <path
      d="M0,35 C20,35 20,15 40,15 C60,15 60,25 80,25 C100,25 100,5 120,5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-emerald-500"
    />
    <path
      d="M0,35 C20,35 20,15 40,15 C60,15 60,25 80,25 C100,25 100,5 120,5 L120,40 L0,40 Z"
      fill="url(#gradientUp)"
      className="opacity-20"
    />
    <defs>
      <linearGradient id="gradientUp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="currentColor" className="text-emerald-500" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
    </defs>
  </svg>
);

const Step1Visual = () => {
  return (
    <div className="relative h-[400px] w-full">
      {/* Background Card - Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="absolute left-0 top-0 w-[85%] rounded-xl border border-zinc-800 bg-[#0A0A0A] p-6 shadow-2xl"
      >
        <div className="grid grid-cols-2 gap-6">
          {/* Metric 1 */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500">Customers</span>
              <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-600 border border-zinc-800">+ Chart</span>
            </div>
            <div className="mb-4 text-3xl font-bold text-white">-32%</div>
            <div className="h-10 w-full">
              <SparklineDown />
            </div>
          </div>
          {/* Metric 2 */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-500">Cost Management</span>
              <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-600 border border-zinc-800">+ Chart</span>
            </div>
            <div className="mb-4 text-3xl font-bold text-white">-54%</div>
            <div className="h-10 w-full">
              <SparklineDown />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Foreground Card - Weakest Systems */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 40 }}
        animate={{ opacity: 1, x: 40, y: 140 }}
        exit={{ opacity: 0, x: 20, y: 60 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute right-0 top-0 w-[85%] rounded-xl border border-zinc-800 bg-[#0F0F0F] p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/5 backdrop-blur-xl"
      >
        <h4 className="mb-4 text-xs font-medium text-zinc-500">Weakest Systems</h4>
        <div className="space-y-4">
          {/* Item 1 */}
          <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800/50 text-zinc-400">
                      <TrendingUp size={14} />
                   </div>
                   Marketing & ads
                </div>
                <span className="text-zinc-500">32% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "32%" }} transition={{ duration: 1, delay: 0.4 }}
                  className="h-full rounded-full bg-zinc-700" 
                />
             </div>
          </div>
          {/* Item 2 */}
          <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800/50 text-zinc-400">
                      <Zap size={14} />
                   </div>
                   AI Automation
                </div>
                <span className="text-zinc-500">14% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "14%" }} transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full bg-zinc-700" 
                />
             </div>
          </div>
           {/* Item 3 */}
           <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800/50 text-zinc-400">
                      <Wallet size={14} />
                   </div>
                   Money & Finance
                </div>
                <span className="text-zinc-500">44% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "44%" }} transition={{ duration: 1, delay: 0.6 }}
                  className="h-full rounded-full bg-zinc-700" 
                />
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Step2Visual = () => {
  return (
    <div className="relative h-[400px] w-full">
       {/* Background Card - Activity Chart */}
       <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.5 }}
        className="absolute left-0 top-0 h-[280px] w-[70%] rounded-xl border border-zinc-800 bg-[#0A0A0A] p-6 shadow-2xl"
      >
        <div className="mb-6 flex items-center justify-between">
           <span className="text-xs font-medium text-zinc-400">Activity</span>
           <span className="text-[10px] text-zinc-600">Month</span>
        </div>
        <div className="flex h-[180px] items-end justify-between gap-2">
           {[40, 65, 45, 80, 55, 70, 40, 90].map((h, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
                className="w-full rounded-t-sm bg-zinc-800/50"
              />
           ))}
        </div>
        <div className="mt-2 flex justify-between px-1 text-[10px] text-zinc-600 uppercase">
           <span>Jan</span>
           <span>Feb</span>
           <span>Mar</span>
           <span>Apr</span>
        </div>
      </motion.div>

      {/* Foreground Card - Code Block */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 80, y: 100 }}
        exit={{ opacity: 0, x: 20, y: 40 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute right-0 top-0 w-[85%] rounded-xl border border-zinc-800 bg-[#0D0D0D] p-1 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]"
      >
         <div className="rounded-lg bg-[#111] p-4 font-mono text-xs leading-relaxed text-zinc-400">
            <div className="mb-3 flex gap-1.5">
               <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
               <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
               <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
            <div className="space-y-1">
               <div className="text-zinc-500">// Build & Implement -{'>'}</div>
               <br />
               <div><span className="text-purple-400">async function</span> <span className="text-blue-400">generateResponse</span>(prompt) {'{'}</div>
               <div className="pl-4">
                  <span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> fetch('<span className="text-emerald-400/80">https://api.openai...</span>', {'{'}
               </div>
               <div className="pl-8">
                  method: '<span className="text-emerald-400/80">POST</span>',
               </div>
               <div className="pl-8">
                  headers: {'{'}
               </div>
               <div className="pl-12">
                  'Content-Type': '<span className="text-emerald-400/80">application/json</span>',
               </div>
               <div className="pl-12">
                  'Authorization': '<span className="text-emerald-400/80">Bearer YOUR_API_KEY</span>'
               </div>
               <div className="pl-8">{'}'},</div>
               <div className="pl-8">
                  body: JSON.stringify({'{'}
               </div>
               <div className="pl-12">
                  model: '<span className="text-emerald-400/80">gpt-4</span>',
               </div>
            </div>
         </div>
      </motion.div>
    </div>
  );
};

const Step3Visual = () => {
  return (
    <div className="relative h-[400px] w-full">
      {/* Background Card - Growth Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="absolute left-0 top-0 w-[80%] h-[240px] rounded-xl border border-zinc-800 bg-[#0A0A0A] p-6 shadow-2xl"
      >
         {/* Chart Lines */}
         <div className="relative h-full w-full">
            <div className="flex h-full items-end gap-1">
              {/* Fake Area Chart */}
               <svg viewBox="0 0 300 100" className="h-full w-full overflow-visible" preserveAspectRatio="none">
                  <path 
                     d="M0,100 C50,80 80,100 120,40 C160,-20 200,80 250,20 C280,0 300,10 300,10"
                     fill="none"
                     stroke="url(#gradientLine)"
                     strokeWidth="3"
                  />
                   <defs>
                     <linearGradient id="gradientLine" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#52525B" />
                        <stop offset="50%" stopColor="#E4E4E7" />
                        <stop offset="100%" stopColor="#3B82F6" />
                     </linearGradient>
                  </defs>
                  {/* Fill */}
                  <path 
                     d="M0,100 C50,80 80,100 120,40 C160,-20 200,80 250,20 C280,0 300,10 300,10 V120 H0 Z"
                     fill="url(#gradientFill)"
                     className="opacity-20"
                  />
                   <defs>
                     <linearGradient id="gradientFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="transparent" />
                     </linearGradient>
                  </defs>
               </svg>
            </div>
         </div>
      </motion.div>

      {/* Foreground Card - Strong Systems */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 40 }}
        animate={{ opacity: 1, x: 40, y: 140 }}
        exit={{ opacity: 0, x: 20, y: 60 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute right-0 top-0 w-[85%] rounded-xl border border-zinc-800 bg-[#0F0F0F] p-6 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/5 backdrop-blur-xl"
      >
        <h4 className="mb-4 text-xs font-medium text-zinc-400">Growth & Efficiency Driven by AI</h4>
        <div className="space-y-4">
          {/* Item 1 */}
          <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-200 font-medium">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800 text-white">
                      <TrendingUp size={14} />
                   </div>
                   Marketing & ads
                </div>
                <span className="text-zinc-400">84% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "84%" }} transition={{ duration: 1, delay: 0.4 }}
                  className="h-full rounded-full bg-zinc-200 shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                />
             </div>
          </div>
          {/* Item 2 */}
          <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-200 font-medium">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800 text-white">
                      <Zap size={14} />
                   </div>
                   AI Automation
                </div>
                <span className="text-zinc-400">94% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "94%" }} transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full bg-zinc-200 shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                />
             </div>
          </div>
           {/* Item 3 */}
           <div className="space-y-2">
             <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-zinc-200 font-medium">
                   <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-800 text-white">
                      <Wallet size={14} />
                   </div>
                   Money & Finance
                </div>
                <span className="text-zinc-400">88% Score</span>
             </div>
             <div className="h-1.5 w-full rounded-full bg-zinc-900">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "88%" }} transition={{ duration: 1, delay: 0.6 }}
                  className="h-full rounded-full bg-zinc-200 shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                />
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


// --- Main Component ---

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: "Discover & Analyze",
      description: "We audit your existing workflows, tools, and customer data to uncover inefficiencies and automation opportunities. Every system is mapped for clarity.",
      visual: Step1Visual
    },
    {
      id: 1,
      title: "Design & Implement",
      description: "We create tailored AI workflows that align with your goals. Our team builds, tests, and deploys smart systems that integrate into your operations seamlessly.",
      visual: Step2Visual
    },
    {
      id: 2,
      title: "Optimize & Scale",
      description: "We track key metrics and continuously refine performance using real-time insights. As your business evolves, your automation grows with it.",
      visual: Step3Visual
    }
  ];

  const ActiveVisual = steps[activeStep].visual;

  return (
    <section className="bg-black py-32 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="mb-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1">
            <BarChart3 size={12} className="text-white" />
            <span className="text-[10px] font-medium uppercase tracking-widest text-white">Process</span>
          </div>
          <h2 className="mb-6 text-5xl md:text-7xl font-medium tracking-tight">
            Our Simple & <span className="font-serif italic text-zinc-400">Smart Process</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-zinc-400">
            Everything you need to collaborate, create, and scale, all in one place.
          </p>
        </div>

        {/* Step Navigation */}
        <div className="mx-auto mb-24 grid max-w-4xl grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`relative py-4 text-xs font-medium uppercase tracking-widest transition-all duration-300
                ${activeStep === index 
                  ? "text-white" 
                  : "text-zinc-600 hover:text-zinc-400"
                }
              `}
            >
              <div className={`absolute inset-0 rounded-lg border transition-colors duration-300 ${activeStep === index ? "border-zinc-800 bg-zinc-900/30" : "border-transparent"}`} />
              <span className="relative z-10">Step {index + 1}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
           
           {/* Left: Visuals */}
           <div className="relative min-h-[450px] w-full">
              <AnimatePresence mode="wait">
                 <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                 >
                    <ActiveVisual />
                 </motion.div>
              </AnimatePresence>
           </div>

           {/* Right: Text Content */}
           <div className="pl-0 lg:pl-12">
              <AnimatePresence mode="wait">
                 <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                 >
                    <div className="mb-4 text-sm font-mono text-zinc-500">
                       0{activeStep + 1}
                    </div>
                    <h3 className="mb-6 text-3xl md:text-4xl font-medium text-white">
                       {steps[activeStep].title}
                    </h3>
                    <p className="text-lg leading-relaxed text-zinc-400">
                       {steps[activeStep].description}
                    </p>
                 </motion.div>
              </AnimatePresence>
           </div>

        </div>

      </div>
    </section>
  );
}
