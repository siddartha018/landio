import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-40 grayscale"
        >
          <source src="/herolandio.mp4" type="video/mp4" />
        </video>
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
        <div className="absolute inset-0 bg-black/20" /> 
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center pt-20">
        {/* Hero Icon */}
        <div className="mb-12">
          <div className="relative h-24 w-24 flex items-center justify-center rounded-[2rem] bg-gradient-to-b from-zinc-800/50 via-zinc-900/50 to-blue-900/30 p-px shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)] ring-1 ring-white/10 backdrop-blur-xl">
             <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent opacity-50" />
             <Image 
               src="/heroicon.svg" 
               alt="Hero Icon" 
               width={48} 
               height={48} 
               className="relative z-10 w-12 h-12 object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" 
             />
             {/* Glow effect under the icon */}
             <div className="absolute bottom-0 left-1/2 h-1/2 w-3/4 -translate-x-1/2 bg-blue-500/30 blur-2xl" />
             <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-blue-500/20 to-transparent rounded-b-[2rem]" />
          </div>
        </div>

        {/* Tag */}
        <div className="mb-6 flex items-center gap-2.5 text-[10px] font-bold tracking-[0.2em] text-blue-200 uppercase">
           <div className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
           </div>
           TRUSTED BY 1000+ FOUNDERS
        </div>

        {/* Headline */}
        <h1 className="mb-8 max-w-5xl text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1]">
          <span className="bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-transparent">Build Enterprise-Grade</span>
          <br />
          <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            SaaS <span className="font-serif italic text-white">From Day One</span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mb-12 max-w-lg text-lg text-zinc-400 sm:text-xl font-light tracking-wide">
          Supercharge.cx gives startups a production-ready architecture with enterprise security, speed, and reliability — so you can launch fast today and scale without rewrites tomorrow.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link
            href="#"
            className="group relative flex items-center gap-3 rounded-full bg-zinc-900/40 px-8 py-4 text-sm font-medium text-white transition-all hover:bg-zinc-800/60 border border-white/10 hover:border-white/20 backdrop-blur-md overflow-hidden"
          >
            <span className="relative z-10">Get Early Access</span>
            <svg 
              width="10" 
              height="10" 
              viewBox="0 0 12 12" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
               <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            
            {/* Gradient glow effect on hover */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transform" />
          </Link>
          
          <Link href="#" className="text-zinc-400 text-sm hover:text-white transition-colors underline underline-offset-4">
            View Architecture Overview
          </Link>
        </div>
        
        {/* Social Icons - Absolute Bottom */}
         <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-12 pt-8 border-t border-white/5 w-full max-w-xs justify-center">
            {/* X */}
            <Link href="#" className="text-zinc-500 hover:text-white transition-colors duration-300">
              <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </Link>
            {/* Insta */}
            <Link href="#" className="text-zinc-500 hover:text-white transition-colors duration-300">
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-5 w-5"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </Link>
            {/* Facebook */}
             <Link href="#" className="text-zinc-500 hover:text-white transition-colors duration-300">
               <svg fill="currentColor" viewBox="0 0 24 24" className="h-5 w-5"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.048 0-2.733.984-2.733 2.557v1.414h5.08l-.626 3.667h-4.454v7.98h-5.08z" /></svg>
             </Link>
         </div>
         
         {/* Scroll Indicator */}
         <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-pulse text-zinc-700">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
         </div>
      </div>
    </section>
  );
}
