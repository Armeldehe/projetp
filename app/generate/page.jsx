// Exemple pour app/generate/page.jsx (JS)
"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function GeneratePage() {
  const supabase = createClient();

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");

  const getCurrentUser = async () => {
    // Première tentative : getUser()
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) return userData.user;
    } catch (e) {
      console.warn("getUser() failed:", e);
    }

    // Deuxième tentative : getSession()
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.user) return sessionData.session.user;
    } catch (e) {
      console.warn("getSession() failed:", e);
    }

    // Troisième tentative : lire la session via onAuthStateChange (attente courte)
    return await new Promise((resolve) => {
      const timeout = setTimeout(() => {
        // si rien après 1500ms, on renvoie null
        resolve(null);
      }, 1500);

      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          clearTimeout(timeout);
          sub.subscription.unsubscribe();
          resolve(session.user);
        }
      });
    });
  };

  const handleGenerate = async () => {
    setError("");
    setResult("");

    if (prompt.trim().length === 0) {
      setError("Veuillez entrer un texte.");
      return;
    }

    setLoading(true);

    // Récupère l'utilisateur de façon robuste
    const user = await getCurrentUser();
    console.log("DEBUG current user:", user);

    if (!user) {
      setLoading(false);
      setError(
        "Utilisateur introuvable. Vérifie que tu es connecté. Si le problème persiste, supprime les pages /login dupliquées puis reconnecte-toi."
      );
      return;
    }

    const body = { prompt: prompt, user_id: user.id };
    console.log("DEBUG request body:", body);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const text = await res.text();
      let json;
      try {
        json = JSON.parse(text);
      } catch (e) {
        json = { raw: text };
      }
      console.log("DEBUG /api/generate response:", res.status, json);

      if (!res.ok) {
        setError(json.error || `Erreur serveur (${res.status})`);
      } else {
        setResult(json.result || "Aucun résultat retourné.");
      }
    } catch (err) {
      console.error("Network error:", err);
      setError(err.message || "Erreur réseau");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <a href="/dashboard">← Retour au Dashboard</a>
      <h1>Créer une génération IA</h1>

      <textarea
        placeholder="Décris ce que tu veux générer…"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: "100%", height: 150, marginTop: 20, padding: 10 }}
      />

      <div style={{ marginTop: 12 }}>
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Génération..." : "Générer"}
        </button>
      </div>

      {error && <p style={{ color: "salmon", marginTop: 16 }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 20, whiteSpace: "pre-wrap" }}>
          <h3>Résultat</h3>
          <div style={{ padding: 12, border: "1px solid #444", borderRadius: 6 }}>
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
