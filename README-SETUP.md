# Configuration du Projet

## ✅ Fonctionnalités Implémentées

- ✔️ Authentification complète (login/signup)
- ✔️ Profils liés automatiquement (création automatique via trigger)
- ✔️ Table sécurisée avec Row Level Security (RLS)
- ✔️ Dashboard connecté avec historique
- ✔️ Page de génération IA
- ✔️ Insertion automatique dans Supabase
- ✔️ Historique des générations par utilisateur

## 📋 Prérequis

1. Node.js installé
2. Compte Supabase
3. Clé API OpenAI

## 🚀 Installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configuration des variables d'environnement

Créez un fichier `.env.local` à la racine du projet avec :

```env
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_anon_key
SUPABASE_SERVICE_ROLE_KEY=votre_service_role_key
OPENAI_API_KEY=votre_clé_openai
```

### 3. Configuration Supabase

1. Allez dans votre projet Supabase
2. Ouvrez l'éditeur SQL
3. Copiez-collez le contenu du fichier `supabase-setup.sql`
4. Exécutez le script SQL

Ce script va :

- Créer la table `profiles` avec RLS
- Créer la table `generations` avec RLS
- Créer un trigger pour créer automatiquement un profil lors de l'inscription
- Configurer les politiques de sécurité (RLS)

### 4. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

```
projet-p/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API route pour génération IA
│   ├── dashboard/
│   │   └── page.jsx               # Dashboard utilisateur
│   ├── generate/
│   │   └── page.tsx               # Page de génération IA
│   ├── login/
│   │   └── page.tsx               # Page de connexion
│   ├── signup/
│   │   └── page.jsx               # Page d'inscription
│   └── page.tsx                   # Page d'accueil
├── lib/
│   └── supabase.ts               # Client Supabase (serveur)
├── utils/
│   └── supabase/
│       └── client.ts              # Client Supabase (client)
└── supabase-setup.sql            # Script SQL de configuration
```

## 🔒 Sécurité

- **Row Level Security (RLS)** : Activé sur toutes les tables
- **Authentification** : Vérification du token JWT dans l'API route
- **Politiques RLS** : Les utilisateurs ne peuvent voir/modifier que leurs propres données

## 🎯 Utilisation

1. **Inscription** : Créez un compte sur `/signup`
2. **Connexion** : Connectez-vous sur `/login`
3. **Dashboard** : Consultez vos générations sur `/dashboard`
4. **Génération** : Créez une nouvelle génération IA sur `/generate`

## 📝 Notes

- Les profils sont créés automatiquement lors de l'inscription
- Toutes les générations sont liées à l'utilisateur connecté
- L'historique est filtré par utilisateur via RLS
- L'API route vérifie l'authentification avant chaque génération
