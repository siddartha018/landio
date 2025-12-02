import React from "react";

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

const GaugeIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-blue-500"
  >
    <path
      d="M20 100C20 55.8172 55.8172 20 100 20"
      stroke="url(#gauge-gradient)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M20 100C20 55.8172 55.8172 20 100 20"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeOpacity="0.1"
    />
     <path
      d="M100 20 A 80 80 0 0 0 20 100"
      stroke="white"
      strokeWidth="1"
      strokeOpacity="0.1"
      strokeDasharray="4 4"
    />
    <line
      x1="60"
      y1="60"
      x2="90"
      y2="75"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      className="origin-center animate-[spin_3s_ease-in-out_infinite]"
      style={{ transformOrigin: "60px 60px" }}
    />
    <circle cx="60" cy="60" r="4" fill="white" />
    <defs>
      <linearGradient
        id="gauge-gradient"
        x1="20"
        y1="100"
        x2="100"
        y2="20"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#3b82f6" stopOpacity="0" />
        <stop offset="1" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
  </svg>
);

const ChartIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="30"
      y="60"
      width="16"
      height="40"
      rx="4"
      fill="white"
      fillOpacity="0.1"
    />
    <rect
      x="52"
      y="40"
      width="16"
      height="60"
      rx="4"
      fill="white"
      fillOpacity="0.2"
    />
    <rect
      x="74"
      y="50"
      width="16"
      height="50"
      rx="4"
      fill="white"
      fillOpacity="0.1"
    />
     <rect
      x="52"
      y="40"
      width="16"
      height="60"
      rx="4"
      stroke="url(#chart-gradient)"
      strokeWidth="1"
      fill="none"
    />
    <defs>
         <linearGradient
        id="chart-gradient"
        x1="60"
        y1="40"
        x2="60"
        y2="100"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#3b82f6" />
        <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const NetworkIcon = () => (
  <svg
    width="120"
    height="120"
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="60" cy="60" r="6" fill="white" fillOpacity="0.8" />
    <circle cx="60" cy="60" r="12" stroke="white" strokeOpacity="0.2" />
    
    <circle cx="30" cy="50" r="4" fill="white" fillOpacity="0.2" />
    <line x1="34" y1="51" x2="54" y2="58" stroke="white" strokeOpacity="0.1" />
    
    <circle cx="90" cy="40" r="4" fill="white" fillOpacity="0.2" />
    <line x1="86" y1="42" x2="66" y2="56" stroke="white" strokeOpacity="0.1" />

    <circle cx="40" cy="90" r="4" fill="white" fillOpacity="0.2" />
    <line x1="43" y1="86" x2="56" y2="66" stroke="white" strokeOpacity="0.1" />
    
     <circle cx="80" cy="80" r="4" fill="white" fillOpacity="0.2" />
    <line x1="77" y1="77" x2="64" y2="64" stroke="white" strokeOpacity="0.1" />
    
    <circle cx="60" cy="20" r="4" fill="white" fillOpacity="0.2" />
    <line x1="60" y1="24" x2="60" y2="48" stroke="white" strokeOpacity="0.1" />

  </svg>
);

const features = [
  {
    title: "Real-Time Intelligence",
    description: "Access accurate, real-time data to drive smarter decisions",
    icon: <GaugeIcon />,
  },
  {
    title: "Measurable Impact",
    description:
      "Track performance, uncover insights, and achieve data-backed growth",
    icon: <ChartIcon />,
  },
  {
    title: "Seamless Integration",
    description:
      "Connect tools, teams, and workflows with intelligent automation",
    icon: <NetworkIcon />,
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
            Why Choose <span className="font-serif italic text-zinc-400">Us?</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Everything you need to automate, optimize, and scale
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
              <div className="mb-8 flex h-40 w-full items-center justify-center opacity-80 transition-opacity group-hover:opacity-100">
                {feature.icon}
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

