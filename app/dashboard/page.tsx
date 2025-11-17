"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const supabase = createClient();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [generations, setGenerations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      // Vérifier l'utilisateur
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        router.push("/login");
        return;
      }

      setUser(user);

      // Charger les generations
      const { data: gens, error: gensError } = await supabase
        .from("generations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (gensError) {
        console.error("Erreur chargement générations:", gensError);
      }

      setGenerations(gens || []);
      setLoading(false);
    };

    loadData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  if (loading) {
    return (
      <div style={{ padding: 30 }}>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1>Dashboard 🎉</h1>
        <button
          onClick={handleLogout}
          style={{
            padding: "8px 16px",
            background: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Déconnexion
        </button>
      </div>

      {user && <p>Connecté : {user.email}</p>}

      <a href="/generate">
        <button
          style={{
            padding: "10px 20px",
            background: "black",
            color: "white",
            borderRadius: 6,
            marginTop: 20,
            cursor: "pointer",
            border: "none",
          }}
        >
          + Nouvelle génération IA
        </button>
      </a>

      <h2 style={{ marginTop: 40 }}>Vos générations ({generations.length})</h2>

      {generations.length === 0 && <p>Aucune génération pour le moment…</p>}

      {generations.map((g) => (
        <div
          key={g.id}
          style={{
            padding: 20,
            border: "1px solid #ddd",
            borderRadius: 8,
            marginBottom: 15,
            background: "#f9f9f9",
          }}
        >
          <p><b>Prompt :</b> {g.prompt}</p>
          <p><b>Résultat :</b> {g.result}</p>
          <p style={{ fontSize: 12, opacity: 0.5, marginTop: 10 }}>
            {new Date(g.created_at).toLocaleString("fr-FR")}
          </p>
        </div>
      ))}
    </div>
  );
}
