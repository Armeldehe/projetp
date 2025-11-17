"use client";

import { useState } from "react";

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <div style={{ fontFamily: "sans-serif", background: "white" }}>

      {/* ============= NAVBAR ============= */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, backgroundColor: "#1F3B8A", borderBottom: "4px solid #F5C242" }}>
        <div style={{ maxWidth: "90rem", margin: "0 auto", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <img src="/logo-posti.png" alt="Posti" style={{ height: "2.5rem" }} />
            <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "white" }}>Posti</span>
          </div>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <a href="#features" style={{ color: "white", textDecoration: "none", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.currentTarget.style.color = "#F5C242"} onMouseOut={(e) => e.currentTarget.style.color = "white"}>Features</a>
            <a href="#pricing" style={{ color: "white", textDecoration: "none", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.currentTarget.style.color = "#F5C242"} onMouseOut={(e) => e.currentTarget.style.color = "white"}>Pricing</a>
            <a href="/login" style={{ color: "white", textDecoration: "none", fontWeight: "500", transition: "color 0.3s" }} onMouseOver={(e) => e.currentTarget.style.color = "#F5C242"} onMouseOut={(e) => e.currentTarget.style.color = "white"}>Login</a>
            <a href="/signup" style={{ padding: "0.75rem 1.5rem", backgroundColor: "#F5C242", color: "#1F3B8A", fontWeight: "bold", borderRadius: "0.5rem", textDecoration: "none", transition: "all 0.3s", cursor: "pointer" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ============= HERO SECTION ============= */}
      <section style={{ position: "relative", padding: "4rem 2rem", background: "linear-gradient(135deg, #1F3B8A 0%, #2d5aa3 100%)", color: "white", textAlign: "center" }}>
        <div style={{ maxWidth: "80rem", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          {/* Left Text */}
          <div style={{ textAlign: "left" }}>
            <div style={{ display: "inline-block", padding: "0.5rem 1rem", backgroundColor: "#F5C242", color: "#1F3B8A", borderRadius: "9999px", fontSize: "0.9rem", fontWeight: "bold", marginBottom: "1.5rem" }}>
              ✨ Powered by AI
            </div>

            <h1 style={{ fontSize: "3rem", fontWeight: "900", marginBottom: "1.5rem", lineHeight: "1.2" }}>
              Génère, publie <br/>
              <span style={{ color: "#F5C242" }}>et vends</span>
            </h1>

            <p style={{ fontSize: "1.1rem", marginBottom: "2rem", opacity: 0.9, lineHeight: "1.6" }}>
              Ton assistant IA qui crée des contenus prêts à poster pour ton business, en quelques secondes. Simple, rapide et local.
            </p>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
              <a href="/signup" style={{ padding: "1rem 2rem", backgroundColor: "#F5C242", color: "#1F3B8A", fontWeight: "bold", borderRadius: "0.5rem", textDecoration: "none", transition: "all 0.3s", cursor: "pointer", fontSize: "1rem" }} onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
                Commencer gratuitement
              </a>
              <a href="#features" style={{ padding: "1rem 2rem", border: "2px solid white", color: "white", fontWeight: "bold", borderRadius: "0.5rem", textDecoration: "none", transition: "all 0.3s", cursor: "pointer", fontSize: "1rem" }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = "#F5C242"; e.currentTarget.style.color = "#1F3B8A"; e.currentTarget.style.borderColor = "#F5C242"; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "white"; }}>
                Voir les features
              </a>
            </div>

            <div style={{ display: "flex", gap: "2rem", fontSize: "0.95rem", opacity: 0.9 }}>
              <div>✓ Pas de carte bancaire</div>
              <div>✓ Installation 2 min</div>
              <div>✓ Support 24/7</div>
            </div>
          </div>

          {/* Right: Robot with Animation */}
          <div style={{ textAlign: "center" }}>
            <img
              src="/posti-robot.png"
              alt="Mascotte Posti"
              style={{ maxWidth: "100%", height: "auto", maxHeight: "400px", animation: "float 3s ease-in-out infinite" }}
            />
          </div>
        </div>
      </section>


      {/* ============= FEATURES SECTION ============= */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 text-center">

          <h2 className="text-3xl font-bold text-postiBlue">Pourquoi utiliser Posti ?</h2>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            {/* Feature Card */}
            <div className="p-8 bg-slate-50 rounded-xl shadow hover:shadow-lg transition">
              <img src="/posti-robot.png" className="w-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-postiBlue">Ultra rapide</h3>
              <p className="text-gray-600 mt-2">Génère des posts en 2 secondes.</p>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl shadow hover:shadow-lg transition">
              <img src="/posti-robot.png" className="w-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-postiBlue">Contenu de qualité</h3>
              <p className="text-gray-600 mt-2">Des textes optimisés pour vendre.</p>
            </div>

            <div className="p-8 bg-slate-50 rounded-xl shadow hover:shadow-lg transition">
              <img src="/posti-robot.png" className="w-16 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-postiBlue">Adapté au marché local</h3>
              <p className="text-gray-600 mt-2">Conçu pour la Côte d’Ivoire & l’Afrique.</p>
            </div>

          </div>
        </div>
      </section>


      {/* ============= PRICING SECTION ============= */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-6xl mx-auto px-5">

          <h2 className="text-3xl font-bold text-center text-postiBlue">
            Tarifs simples et accessibles
          </h2>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            {/* FREE */}
            <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-postiBlue">Free</h3>
              <p className="mt-1 text-gray-500">0 FCFA / mois</p>
              <ul className="mt-5 space-y-2 text-gray-700">
                <li>✔ 10 générations / mois</li>
                <li>✔ Dashboard</li>
                <li>✔ Robot Posti</li>
              </ul>
              <a href="/signup" className="mt-6 block text-center bg-postiBlue text-white py-3 rounded-md">
                Essayer
              </a>
            </div>

            {/* STARTER */}
            <div className="p-8 bg-postiBlue text-white rounded-xl shadow-lg border-2 border-postiYellow">
              <h3 className="text-xl font-semibold">Starter</h3>
              <p className="mt-1 opacity-90">2 500 FCFA / mois</p>
              <ul className="mt-5 space-y-2">
                <li>✔ 200 générations / mois</li>
                <li>✔ Templates premium</li>
                <li>✔ Support prioritaire</li>
              </ul>
              <a href="/signup" className="mt-6 block text-center bg-postiYellow text-postiBlue py-3 rounded-md font-bold">
                Choisir Starter
              </a>
            </div>

            {/* PRO */}
            <div className="p-8 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-postiBlue">Pro</h3>
              <p className="mt-1 text-gray-500">8 000 FCFA / mois</p>
              <ul className="mt-5 space-y-2 text-gray-700">
                <li>✔ Générations illimitées</li>
                <li>✔ Tous les templates</li>
                <li>✔ Intégrations avancées</li>
              </ul>
              <a href="/signup" className="mt-6 block text-center bg-postiBlue text-white py-3 rounded-md">
                Prendre Pro
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* ============= TESTIMONIALS SECTION ============= */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 text-center">

          <h2 className="text-3xl font-bold text-postiBlue">
            Ils utilisent déjà Posti
          </h2>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            <div className="p-6 bg-slate-50 rounded-xl shadow">
              <p className="italic">“Posti a transformé mes réseaux sociaux.”</p>
              <p className="mt-4 font-semibold text-postiBlue">— Awa, Mode</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl shadow">
              <p className="italic">“Plus d’idées ? Posti s’occupe de tout.”</p>
              <p className="mt-4 font-semibold text-postiBlue">— Patrick, Restaurant</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl shadow">
              <p className="italic">“Parfait pour mes clients, j’adore.”</p>
              <p className="mt-4 font-semibold text-postiBlue">— Mireille, Beauté</p>
            </div>

          </div>

        </div>
      </section>


      {/* ============= FOOTER ============= */}
      <footer className="bg-postiBlue text-white py-10 mt-10">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-3 gap-10">

          <div>
            <img src="/logo-posti.png" className="h-12 mb-4" />
            <p className="opacity-80">Posti — Génère, publie et vends.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Navigation</h4>
            <ul className="space-y-2 opacity-80">
              <li><a href="/login" className="hover:text-postiYellow">Connexion</a></li>
              <li><a href="/signup" className="hover:text-postiYellow">Créer un compte</a></li>
              <li><a href="/pricing" className="hover:text-postiYellow">Tarifs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <p className="opacity-80">hello@posti.com</p>
            <p className="opacity-80 mt-2">Fait en Côte d’Ivoire 🇨🇮</p>
          </div>

        </div>

        <div className="mt-10 text-center opacity-70 text-sm">
          © {new Date().getFullYear()} Posti. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
