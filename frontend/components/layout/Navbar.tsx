 "use client";

import Link from "next/link";
import { Menu, User } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DCC7] bg-[#FAF8F4]/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="font-serif text-3xl font-bold tracking-wide text-[#1C1410]">
            RH
          </span>

          <span className="-mt-1 text-[10px] uppercase tracking-[4px] text-[#C9A96E]">
            Beauty Studio
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition hover:text-[#C9A96E]"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full border px-4 py-2 transition hover:border-[#C9A96E]"
          >
            <User size={18} />
            Login
          </Link>

          <Link
            href="/booking"
            className="rounded-full bg-[#C9A96E] px-6 py-3 font-medium text-black transition hover:opacity-90"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden">
          <Menu />
        </button>

      </div>
    </header>
  );
}