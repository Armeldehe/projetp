"use client"
import { createClient } from "@/utils/supabase/client"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Signup() {
  const supabase = createClient()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const { data, error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      })
      
      if (error) {
        setMessage(error.message)
        return
      }
      
      if (data.user) {
        setMessage("Compte créé ! Vérifie tes emails 🎉")
        // Rediriger après 2 secondes
        setTimeout(() => {
          router.push("/login")
        }, 2000)
      }
    } catch (error) {
      console.error("Erreur:", error)
      setMessage("Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Créer un compte</h2>

      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ display: "block", marginBottom: 10, padding: 8, width: "100%", maxWidth: 300 }}
        />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={6}
          style={{ display: "block", marginBottom: 10, padding: 8, width: "100%", maxWidth: 300 }}
        />

        <button type="submit" disabled={loading} style={{ padding: "10px 20px", marginBottom: 10 }}>
          {loading ? "Création..." : "S'inscrire"}
        </button>
      </form>

      <p style={{ color: message.includes("erreur") || message.includes("Error") ? "red" : "green" }}>
        {message}
      </p>

      <a href="/login" style={{ marginTop: 20, display: "block" }}>
        Déjà un compte ? Se connecter
      </a>
    </div>
  )
}
