"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const Nav: React.FC = () => {
  return (
    <header className="w-full bg-[var(--posti-blue)] shadow-md py-3 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-posti.png"
            alt="Posti Logo"
            width={40}
            height={40}
            className="rounded-md"
            priority
          />
          <span className="text-white font-bold text-xl tracking-wide">
            Posti
          </span>
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-white font-medium">
          <Link href="#features" className="hover:text-[var(--posti-yellow)] transition">
            Features
          </Link>

          <Link href="#pricing" className="hover:text-[var(--posti-yellow)] transition">
            Pricing
          </Link>

          <Link
            href="/signup"
            className="ml-4 bg-[var(--posti-yellow)] text-[var(--posti-blue)] px-4 py-2 rounded-lg font-bold shadow hover:scale-105 transition"
          >
            Get Started
          </Link>
        </nav>

        {/* MOBILE BURGER (non fonctionnel pour le moment) */}
        <div className="md:hidden text-white text-2xl cursor-pointer">
          ☰
        </div>
      </div>
    </header>
  );
};

export default Nav;
