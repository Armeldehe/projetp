"use client";

import Image from "next/image";
import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="relative py-32 bg-gradient-to-b from-[var(--posti-blue)] to-[#0f1d47] text-white overflow-hidden">
      
      {/* Glow */}
      <div className="absolute w-[380px] h-[380px] bg-[var(--posti-yellow)]/20 blur-3xl rounded-full top-32 right-16"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT */}
        <div className="fade-up">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Génère, publie<br />
            <span className="text-[var(--posti-yellow)]">et vends</span>
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-md">
            Ton assistant IA pour créer des contenus prêts à publier.  
            Simple, rapide et optimisé pour l’Afrique.
          </p>

          <div className="flex gap-4 mt-8">
            <a href="/signup" className="btn-primary !text-[var(--posti-blue)] !bg-[var(--posti-yellow)]">
              Commencer gratuitement
            </a>

            <a href="#features" className="btn-secondary">
              Voir comment ça marche →
            </a>
          </div>
        </div>

        {/* RIGHT — ROBOT */}
        <div className="flex justify-center fade-up">
          <div className="relative">
            <Image
              src="/posti-robot.png"
              alt="Robot Posti"
              priority
              width={360}
              height={360}
              className="animate-float drop-shadow-2xl"
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-64 h-20 bg-[var(--posti-yellow)]/15 blur-2xl rounded-full"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
