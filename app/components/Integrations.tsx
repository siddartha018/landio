'use client';

import { motion } from 'framer-motion';
import {
  Figma,
  Facebook,
  Instagram,
  Chrome,
  Layers,
  Cloud,
  FileText,
  User,
  Box,
  Twitter,
  Github,
  Slack,
  Dribbble,
  Linkedin,
  Youtube,
  Twitch,
  Gitlab,
  CreditCard
} from 'lucide-react';

const integrations = [
  [
    { icon: <Dribbble className="w-6 h-6" />, name: "Dribbble" }, // Placeholder for Pinterest
    { icon: <Figma className="w-6 h-6" />, name: "Figma" },
    { icon: <Twitter className="w-6 h-6" />, name: "X" },
    { icon: <Facebook className="w-6 h-6" />, name: "Facebook" },
    { icon: <Dribbble className="w-6 h-6" />, name: "Pinterest" },
  ],
  [
    { icon: <Layers className="w-6 h-6" />, name: "Stack" },
    { icon: <Instagram className="w-6 h-6" />, name: "Instagram" },
    { icon: <Chrome className="w-6 h-6" />, name: "Chrome" },
    { icon: <User className="w-6 h-6" />, name: "Contacts" },
    { icon: <Layers className="w-6 h-6" />, name: "Stack" },
  ],
  [
    { icon: <Box className="w-6 h-6" />, name: "Square" }, // Placeholder for S icon
    { icon: <CreditCard className="w-6 h-6" />, name: "PayPal" },
    { icon: <Cloud className="w-6 h-6" />, name: "Cloud" },
    { icon: <FileText className="w-6 h-6" />, name: "Notion" },
    { icon: <Box className="w-6 h-6" />, name: "Square" },
  ],
];

const CreditCardIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

const MarqueeRow = ({ icons, direction = 'left', speed = 20 }: { icons: typeof integrations[0], direction?: 'left' | 'right', speed?: number }) => {
  return (
    <div className="flex overflow-hidden relative w-full py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        initial={{ x: direction === 'left' ? 0 : "-50%" }}
        animate={{ x: direction === 'left' ? "-50%" : 0 }}
        transition={{
          duration: speed,
          ease: "linear",
          repeat: Infinity,
        }}
        className="flex gap-4 min-w-max px-2"
      >
        {[...icons, ...icons, ...icons, ...icons].map((item, idx) => (
          <div
            key={idx}
            className="w-16 h-16 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            {item.icon}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function Integrations() {
  return (
    <section className="py-24 bg-black text-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium tracking-wider text-gray-400 uppercase">
            <Layers className="w-3 h-3" />
            Integrations
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-medium mb-6 tracking-tight">
          Seamless <span className="font-serif italic text-gray-400">Integrations</span>
        </h2>

        <p className="text-lg text-gray-400 mb-16 max-w-lg mx-auto">
          Interact with all your favorite software without unnecessary fuss
        </p>

        {/* Marquee Container */}
        <div className="relative max-w-2xl mx-auto">
            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5 blur-3xl -z-10" />
            
            <div className="border border-white/10 bg-white/[0.02] rounded-3xl p-8 md:p-12 overflow-hidden relative backdrop-blur-sm">
                
                {/* Rows */}
                <div className="space-y-4 relative z-10">
                    <MarqueeRow icons={integrations[0]} direction="left" speed={25} />
                    <MarqueeRow icons={integrations[1]} direction="right" speed={25} />
                    <MarqueeRow icons={integrations[2]} direction="left" speed={25} />
                </div>

                {/* Side Fade Gradients */}
                <div className="absolute top-0 left-0 bottom-0 w-20 bg-gradient-to-r from-black/80 to-transparent z-20 pointer-events-none" />
                <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-l from-black/80 to-transparent z-20 pointer-events-none" />
            </div>
        </div>

        {/* Bottom Quote */}
        <p className="mt-16 text-lg text-gray-400 max-w-2xl mx-auto font-light">
          "Our AI automation plugs into your stack to create a unified, intelligent workflow"
        </p>
      </div>
    </section>
  );
}

