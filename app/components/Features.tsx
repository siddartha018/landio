import React from 'react';

export default function Features() {
  const features = [
    {
      title: "Workflow Automation",
      description: "Automate complex business processes to boost speed, clarity, and efficiency.",
      icon: (
        <div className="flex gap-2 items-center justify-center opacity-80">
           <svg className="w-6 h-6 text-zinc-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
             <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l6 6m0 0l-3 3m3-3l-3-3M4 12h6M12 4v16" /> {/* Simplified path metaphor */}
             <path d="M17 8l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/>
             <circle cx="6" cy="12" r="2" />
             <circle cx="18" cy="12" r="2" />
             <path d="M8 12h8" strokeLinecap="round" />
           </svg>
           <svg className="w-6 h-6 text-zinc-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
             <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.077-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
           </svg>
        </div>
      ),
      // Custom SVG for Workflow + Brain
      iconContent: (
        <div className="flex gap-4 items-center justify-center">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <circle cx="4" cy="12" r="2" />
              <circle cx="20" cy="6" r="2" />
              <path d="M6 12h4c2 0 4-2 4-4V6h4" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.55 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
              <path d="M12 4.5a2.5 2.5 0 0 1 4.96.44 2.5 2.5 0 0 1 2.96 3.08 3 3 0 0 1 .34 5.55 2.5 2.5 0 0 1-1.32 4.24 2.5 2.5 0 0 1-1.98 3" opacity="0.5"/>
           </svg>
        </div>
      )
    },
    {
      title: "Custom AI Solutions",
      description: "Build tailored AI systems that align with your business goals and challenges.",
      iconContent: (
         <div className="flex gap-4 items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <path d="M6 8V5" strokeLinecap="round" />
               <path d="M6 19v-5" strokeLinecap="round" />
               <circle cx="6" cy="11" r="3" />
               <path d="M18 16v-5" strokeLinecap="round" />
               <path d="M18 8V5" strokeLinecap="round" />
               <circle cx="18" cy="19" r="3" transform="rotate(180 18 19)" />
            </svg>
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
               <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
         </div>
      )
    },
    {
      title: "AI Assistant",
      description: "Deploy intelligent virtual agents to streamline tasks.",
      iconContent: (
         <div className="flex gap-4 items-center justify-center">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <rect x="3" y="6" width="18" height="12" rx="2" />
               <circle cx="9" cy="12" r="1.5" fill="currentColor" className="text-zinc-500" />
               <circle cx="15" cy="12" r="1.5" fill="currentColor" className="text-zinc-500" />
               <path d="M12 3v3" />
            </svg>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <path d="M12 3L14.5 8.5L20 9.25L16 13.5L17 19L12 16L7 19L8 13.5L4 9.25L9.5 8.5L12 3Z" />
               <path d="M5 5L6 7L8 7.5L6.5 9L7 11L5 10L3 11L3.5 9L2 7.5L4 7L5 5Z" />
            </svg>
         </div>
      )
    },
    {
      title: "Sales & Marketing",
      description: "Leverage AI to optimize campaigns, track leads, and personalize outreach.",
      iconContent: (
        <div className="flex gap-4 items-center justify-center">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <path d="M15 3h6v6" />
              <path d="M10 14L21 3" />
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
           </svg>
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
              <path d="M22 12A10 10 0 0 0 12 2v10z" />
           </svg>
        </div>
      )
    },
    {
      title: "Performance Tracking",
      description: "Track automation results in real time to improve and scale your workflows.",
      iconContent: (
        <div className="flex gap-4 items-center justify-center">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <path d="M3 3v18h18" />
              <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
           </svg>
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <path d="M18 20V10" />
               <path d="M12 20V4" />
               <path d="M6 20v-6" />
           </svg>
        </div>
      )
    },
    {
      title: "Seamless Integrations",
      description: "Connect your tools and apps for smooth, unified AI-powered workflows.",
      iconContent: (
        <div className="flex gap-4 items-center justify-center">
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
              <path d="M6 10V5c0-1.7 1.3-3 3-3h1" />
              <path d="M10 14.5v1.6" />
              <path d="M18 14l-2.5 2.5" />
              <path d="m11.5 11.5 2.5 2.5" />
              <circle cx="14" cy="14" r="8" opacity="0.5" />
           </svg>
           <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-400">
               <path d="M3 6h18" />
               <path d="M3 12h18" />
               <path d="M3 18h18" />
               <path d="M21 6v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
           </svg>
        </div>
      )
    },
  ];

  return (
    <section className="bg-black py-24 text-white">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-24 text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-100">
               <path d="M21 16.5C21 16.88 20.79 17.21 20.47 17.38L12.57 21.82C12.41 21.94 12.21 22 12 22C11.79 22 11.59 21.94 11.43 21.82L3.53 17.38C3.21 17.21 3 16.88 3 16.5V7.5C3 7.12 3.21 6.79 3.53 6.62L11.43 2.18C11.59 2.06 11.79 2 12 2C12.21 2 12.41 2.06 12.57 2.18L20.47 6.62C20.79 6.79 21 7.12 21 7.5V16.5Z" />
            </svg>
            <span className="text-xs font-medium tracking-wider text-zinc-300 uppercase">Features</span>
          </div>

          {/* Main Title */}
          <h2 className="mb-4 text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl">
            All features in <span className="font-serif italic text-zinc-400">one place</span>
          </h2>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-lg text-zinc-400">
            Everything you need to automate operations, boost productivity
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center rounded-3xl border border-zinc-800/60 bg-zinc-950/50 p-6 text-center transition-all hover:border-zinc-700 hover:bg-zinc-900/30"
            >
              {/* Icon Box */}
              <div className="mb-8 flex h-48 w-full items-center justify-center rounded-2xl border border-zinc-800/50 bg-gradient-to-b from-zinc-900/20 to-zinc-950/80 shadow-inner">
                <div className="flex items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4 backdrop-blur-sm transition-transform duration-500 group-hover:scale-105">
                   {feature.iconContent}
                </div>
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-medium text-white">{feature.title}</h3>
              <p className="max-w-xs text-sm leading-relaxed text-zinc-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
