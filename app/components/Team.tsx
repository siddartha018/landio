import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Linkedin } from 'lucide-react';

const teamMembers = [
  {
    name: 'Ikta Sollork',
    role: 'Founder / Data Analyst',
    image: '/cofounder.jpg',
  },
  {
    name: 'Gwen chase',
    role: 'AI Strategist',
    image: '/cofounder.jpg',
  },
  {
    name: 'James Bond',
    role: 'Automation Engineer',
    image: '/cofounder.jpg',
  },
  {
    name: 'Jenny Will',
    role: 'SEO / Others',
    image: '/cofounder.jpg',
  },
  {
    name: 'Jan Wink',
    role: 'Integration Specialist',
    image: '/cofounder.jpg',
  },
  {
    name: 'Lilli Math',
    role: 'Client Manager',
    image: '/cofounder.jpg',
  },
];

export default function Team() {
  return (
    <section className="bg-black text-white py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 mb-6">
            <span className="w-4 h-4 flex items-center justify-center">
               <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-zinc-400" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
               </svg>
            </span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Our Amazing Team</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium mb-4">
            Get to Know <span className="font-serif italic text-zinc-400">Us</span>
          </h2>
          
          <p className="text-zinc-500 max-w-xl">
            Everything you need to collaborate, create, and scale, all in one place.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="group relative bg-zinc-900/30 border border-zinc-800/50 rounded-[2rem] p-6 transition-colors hover:bg-zinc-900/50 hover:border-zinc-700/50"
            >
              <div className="flex justify-between items-start h-full gap-4">
                {/* Left Content */}
                <div className="flex flex-col justify-between h-full min-h-[140px]">
                  <div>
                    <h3 className="text-xl font-medium text-zinc-100 mb-1">{member.name}</h3>
                    <p className="text-sm text-zinc-500">{member.role}</p>
                  </div>
                  
                  {/* Social Icons */}
                  <div className="flex items-center gap-3 mt-auto">
                    <Link href="#" className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all">
                      <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </Link>
                    <Link href="#" className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all">
                      <Instagram className="w-4 h-4" />
                    </Link>
                    <Link href="#" className="p-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all">
                      <Linkedin className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Image */}
                <div className="relative w-32 h-32 shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

