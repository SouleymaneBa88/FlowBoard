/// <reference types="vite/client" />

/** Variables d'environnement typées (définies dans .env.local, modèle dans .env.example). */
interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
