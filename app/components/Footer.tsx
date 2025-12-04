import Link from "next/link";
import Image from "next/image";
import { Twitter, Facebook, Instagram, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logonew.jpeg"
                alt="Landio"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
          </div>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <span className="sr-only">X</span>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <span className="sr-only">Website</span>
              <Globe className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-12 text-sm text-gray-300 font-medium">
          <Link href="#" className="hover:text-white transition-colors">
            Services
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Blog
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Terms
          </Link>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>&copy; 2025 Landio Template</div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
            <span>Made by Framebase</span>
            <a
              href="mailto:landio@support.com"
              className="hover:text-gray-300 transition-colors"
            >
              landio@support.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

