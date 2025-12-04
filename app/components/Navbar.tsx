import Image from "next/image";
import Link from "next/link";

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.582a.5.5 0 0 1 0 .962L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    <path d="M20 3v4" />
    <path d="M22 5h-4" />
    <path d="M4 17v2" />
    <path d="M5 18H3" />
  </svg>
);

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 w-full bg-black">
      {/* Left: Get Template Button */}
     

      {/* Center: Logo */}
      <div className="flex items-center">
        <Link href="/" className="relative w-32 h-10">
          <Image
            src="/logonew.jpeg"
            alt="Landio"
            fill
            className="object-contain"
            priority
          />
        </Link>
      </div>

      {/* Right: Nav Links */}
      <div className="flex items-center">
        <nav className="flex items-center rounded-full bg-zinc-900/80 border border-zinc-800 p-1.5 backdrop-blur-sm">
          <ul className="flex items-center gap-1">
            {["Services", "Process", "Pricing", "Blog", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={`/${item.toLowerCase()}`}
                  className="block rounded-full px-4 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>


      <div className="flex items-center">
        <Link
          href="#"
          className="flex items-center gap-2 rounded-full bg-zinc-900/80 border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800 hover:border-zinc-700 backdrop-blur-sm"
        >
          <SparkleIcon className="h-4 w-4" />
          <span>Get Template</span>
        </Link>
      </div>
    </header>
  );
}
