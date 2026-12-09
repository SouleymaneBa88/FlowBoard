import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Échoue tôt avec un message clair plutôt qu'avec une erreur réseau obscure.
if (!url || !anonKey) {
  throw new Error('Variables Supabase manquantes : copie .env.example en .env.local et remplis-le.')
}

/**
 * Client Supabase unique de l'application (authentification + base de données).
 * La clé publique est faite pour le navigateur : la sécurité repose sur les règles RLS côté base.
 */
export const supabase = createClient(url, anonKey, {
  auth: {
    // PKCE : le code renvoyé par Google ne sert à rien sans le secret gardé par ce navigateur.
    flowType: 'pkce',
    detectSessionInUrl: true,
    persistSession: true,
    autoRefreshToken: true,
  },
})
