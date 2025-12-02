"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  Mail, 
  MessageSquare, 
  FileText, 
  Sparkles, 
  Search, 
  Terminal, 
  Share2 
} from "lucide-react";
import { useState, useEffect } from "react";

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

const TaskAutomationList = () => {
  // Duplicate tasks to create seamless loop
  const tasks = [
    { icon: MessageSquare, text: "Social media post" },
    { icon: Search, text: "Employee Tracking" },
    { icon: CheckCircle2, text: "Payment reminder" },
    { icon: FileText, text: "Cost Management" },
    { icon: MessageSquare, text: "Social media post" },
    { icon: Search, text: "Employee Tracking" },
    { icon: CheckCircle2, text: "Payment reminder" },
    { icon: FileText, text: "Cost Management" },
  ];

  return (
    <div className="w-full max-w-[240px] h-[160px] overflow-hidden relative mask-linear-gradient">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10 pointer-events-none" />
      <motion.div
        animate={{ y: [0, -192] }} // Height of 4 items (approx 48px each)
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex flex-col gap-3"
      >
        {tasks.map((task, i) => (
          <div
            key={i}
            className="flex items-center justify-between bg-[#111] p-3 rounded-lg border border-white/10"
          >
            <div className="flex items-center gap-3">
              <task.icon className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-300">{task.text}</span>
            </div>
            <motion.div
              animate={{ scale: [0.8, 1.2, 1] }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5 
              }}
            >
              <CheckCircle2 className="w-4 h-4 text-blue-500" />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const WorkflowAnimation = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-64 h-64 rounded-full border border-dashed border-white/10" />
      </motion.div>
      
      <div className="relative z-10">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.3)]"
        >
          <Sparkles className="w-8 h-8 text-blue-400" />
        </motion.div>
        
        {/* Floating Icons */}
        {[Mail, FileText, MessageSquare, Terminal].map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2"
            animate={{
              x: [Math.cos(i * (Math.PI / 2)) * 80, Math.cos(i * (Math.PI / 2) + Math.PI) * 80],
              y: [Math.sin(i * (Math.PI / 2)) * 80, Math.sin(i * (Math.PI / 2) + Math.PI) * 80],
              scale: [1, 0.8, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: i * 1,
            }}
          >
            <div className="p-2 bg-[#1A1A1A] rounded-lg border border-white/10">
              <Icon className="w-4 h-4 text-gray-400" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const SearchInterface = () => {
  const [activeTrend, setActiveTrend] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTrend((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-[280px] bg-[#111] rounded-xl border border-white/10 p-4 relative overflow-hidden">
      {/* Scanning effect */}
      <motion.div 
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent z-20 pointer-events-none"
      />
      
      <div className="flex items-center gap-2 bg-[#000] border border-white/10 rounded-lg px-3 py-2 mb-4">
        <Search className="w-4 h-4 text-gray-500" />
        <span className="text-xs text-gray-500">
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Processing data...
          </motion.span>
        </span>
        <span className="ml-auto text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">Live</span>
      </div>
      
      <div className="flex flex-col gap-2">
        {[
          { label: "Software & App Industry", trend: "up" },
          { label: "UX & UI Design Industry", trend: "up" },
          { label: "High Converting Customer", trend: "up" },
        ].map((item, i) => (
          <motion.div
            key={i}
            animate={{ 
              backgroundColor: activeTrend === i ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0)",
              x: activeTrend === i ? 4 : 0
            }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors border border-transparent"
          >
            <div className="flex items-center gap-2">
              <Search className={`w-3 h-3 ${activeTrend === i ? "text-white" : "text-gray-500"}`} />
              <span className={`text-xs ${activeTrend === i ? "text-white" : "text-gray-300"}`}>{item.label}</span>
            </div>
            <motion.div
              animate={{ scale: activeTrend === i ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 1, repeat: Infinity }}
            >
               <div className={`w-1.5 h-1.5 rounded-full ${activeTrend === i ? "bg-blue-500" : "bg-gray-700"}`} />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const CodeEditor = () => {
  return (
    <div className="w-full h-full bg-[#0F0F0F] font-mono text-xs p-4 overflow-hidden">
      <div className="flex items-center gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
        <div className="ml-auto px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-gray-500">
          Code {'</>'}
        </div>
      </div>
      
      <div className="space-y-1 text-gray-400">
        <div className="flex">
          <span className="w-4 text-gray-600 select-none">1</span>
          <span className="ml-4"><span className="text-blue-400">def</span> <span className="text-yellow-400">__init__</span>(self, activation_limit):</span>
        </div>
        <div className="flex">
          <span className="w-4 text-gray-600 select-none">2</span>
          <span className="ml-8">self.activation_limit = </span>
        </div>
        <div className="flex">
          <span className="w-4 text-gray-600 select-none">3</span>
          <span className="ml-8">activation_limit</span>
        </div>
        <div className="flex">
          <span className="w-4 text-gray-600 select-none">4</span>
          <span className="ml-8">self.current_mode = <span className="text-green-400">"idle"</span></span>
        </div>
        <div className="flex">
          <span className="w-4 text-gray-600 select-none">5</span>
        </div>
         <div className="flex">
          <span className="w-4 text-gray-600 select-none">6</span>
          <span className="ml-4"><span className="text-blue-400">def</span> <span className="text-yellow-400">evaluate_task</span>(self, workload):</span>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-2 h-4 bg-blue-500 ml-8 mt-1"
        />
      </div>
    </div>
  );
};

const NetworkGraph = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ opacity: 0.3, scale: 0.5 }}
          animate={{ 
            opacity: [0.3, 0.8, 0.3], 
            scale: [0.5, 1, 0.5],
            x: Math.cos(i * 1.2) * 60,
            y: Math.sin(i * 1.2) * 60
          }}
          transition={{ duration: 3 + i, repeat: Infinity }}
        >
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <div className="absolute top-1/2 left-1/2 w-20 h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent origin-left -translate-y-1/2 rotate-[var(--r)]" style={{ '--r': `${i * 72}deg` } as any} />
        </motion.div>
      ))}
      <div className="z-10 bg-[#1A1A1A] p-3 rounded-full border border-white/10">
        <Share2 className="w-6 h-6 text-white" />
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
            <span className="text-xs font-medium text-white uppercase tracking-wider">Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Smarter Services, <span className="text-gray-500 italic font-serif">Built with AI</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Everything you need to automate operations, boost productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Task Automation */}
          <BentoGridItem
            title="Automate repetitive tasks"
            description="We help you streamline internal operations by automating manual workflows"
            className="md:col-span-1"
          >
            <TaskAutomationList />
          </BentoGridItem>

          {/* Card 2: Automated Workflows */}
          <BentoGridItem
            title="Automated Workflows"
            description="Boost efficiency across teams with smart automation. Build intelligent workflows that automate multi-step processes."
            className="md:col-span-2"
          >
            <WorkflowAnimation />
          </BentoGridItem>

          {/* Card 3: Real-Time Intelligence */}
          <BentoGridItem
            title="Real-Time Intelligence"
            description="Make smarter decisions with live data insights. Tap into real-time data."
            className="md:col-span-1"
          >
            <SearchInterface />
          </BentoGridItem>

          {/* Card 4: Custom AI Agent */}
          <BentoGridItem
            title="Custom AI Agent development"
            description="We develop custom AI agents that integrate seamlessly with your tools"
            className="md:col-span-1"
          >
            <CodeEditor />
          </BentoGridItem>

          {/* Card 5: Strategy Consulting */}
          <BentoGridItem
            title="AI Strategy Consulting"
            description="Get expert guidance to implement AI solutions that drive business growth"
            className="md:col-span-1"
          >
            <NetworkGraph />
          </BentoGridItem>
        </div>
      </div>
    </section>
  );
}
