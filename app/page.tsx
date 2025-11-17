"use client";

import Hero from "./components/Hero";

export default function Home() {
  const features = [
    { icon: "⚡", title: "Ultra rapide", desc: "Génère des posts en 2 secondes." },
    { icon: "✨", title: "Contenu premium", desc: "Templates optimisés pour convertir." },
    { icon: "🌍", title: "Marché local", desc: "Conçu pour l’Afrique et la Côte d’Ivoire." },
  ];

  return (
    <div className="text-gray-800">
      <main>
        <Hero />

        {/* FEATURES */}
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[var(--posti-blue)]">
                Pourquoi choisir Posti ?
              </h2>
              <p className="text-gray-500 mt-2">
                Tout ce dont tu as besoin pour créer du contenu viral en secondes.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <div key={i} className="feature-card">
                  <div className="text-4xl mb-3">{f.icon}</div>
                  <div className="font-bold text-lg text-[var(--posti-blue)]">{f.title}</div>
                  <div className="text-gray-500 mt-2">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[var(--posti-blue)]">
                Tarification simple & transparente
              </h2>
              <p className="text-gray-500 mt-2">
                Choisis le plan qui te convient. Pas de frais cachés.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">

              {/* Free */}
              <div className="pricing-card">
                <h3 className="text-lg font-bold">Free</h3>
                <div className="text-3xl font-extrabold text-[var(--posti-blue)] mt-2">
                  0 <span className="text-sm text-gray-500">FCFA</span>
                </div>
                <p className="mt-4 text-gray-500 text-sm leading-relaxed">
                  ✓ 5 posts/mois<br />
                  ✓ Templates basiques<br />
                  ✓ Support email
                </p>
                <button className="btn-secondary w-full mt-6">Commencer</button>
              </div>

              {/* Starter */}
              <div className="pricing-card border-[2px] border-[var(--posti-yellow)] scale-[1.03]">
                <span className="bg-[var(--posti-yellow)] text-[var(--posti-blue)] px-3 py-1 rounded-full text-xs font-bold">
                  POPULAIRE
                </span>

                <h3 className="text-lg font-bold mt-4">Starter</h3>
                <div className="text-3xl font-extrabold text-[var(--posti-blue)] mt-2">
                  2 500 <span className="text-sm text-gray-500">FCFA</span>
                </div>
                <p className="mt-4 text-gray-500 text-sm leading-relaxed">
                  ✓ 50 posts/mois<br />
                  ✓ 100+ templates<br />
                  ✓ Analytics basiques<br />
                  ✓ Support prioritaire
                </p>
                <button className="btn-primary w-full mt-6">Démarrer maintenant</button>
              </div>

              {/* Pro */}
              <div className="pricing-card">
                <h3 className="text-lg font-bold">Pro</h3>
                <div className="text-3xl font-extrabold text-[var(--posti-blue)] mt-2">
                  8 000 <span className="text-sm text-gray-500">FCFA</span>
                </div>
                <p className="mt-4 text-gray-500 text-sm leading-relaxed">
                  ✓ Posts illimités<br />
                  ✓ Tous les templates<br />
                  ✓ Analytics avancées<br />
                  ✓ Support 24/7
                </p>
                <button className="btn-secondary w-full mt-6">Explorer</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer-bg text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div>© {new Date().getFullYear()} Posti</div>
          <div className="flex gap-4 text-white/80 hover:text-white">
            <a href="#">Docs</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
