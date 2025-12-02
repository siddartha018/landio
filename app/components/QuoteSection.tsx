import Image from "next/image";

const StarIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
      clipRule="evenodd"
    />
  </svg>
);

export default function QuoteSection() {
  return (
    <section className="w-full bg-black py-32 px-6 border-t border-white/10">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Tag */}
        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-zinc-400 uppercase backdrop-blur-sm">
          <StarIcon className="h-3 w-3 text-white" />
          <span>We analyze your data</span>
        </div>

        {/* Main Quote */}
        <h2 className="mb-16 text-3xl font-light leading-relaxed tracking-wide text-zinc-400 sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.3]">
          We find what to{" "}
          <span className="font-serif italic text-white">automate</span>, who
          your users are & how AI can optimize your{" "}
          <span className="font-serif italic text-white">workflow</span>. Best
          part is we also build and launch{" "}
          <span className="font-serif italic text-white">real solutions."</span>
        </h2>

        {/* Profile */}
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-white/10">
            <Image
              src="/cofounder.jpg"
              alt="Co-founder"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-zinc-200">
              Co-founder & AI Strategy Lead
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

