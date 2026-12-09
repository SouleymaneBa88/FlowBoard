/**
 * Données provisoires, partagées par le dashboard et les pages tableaux.
 * Remplacées par Supabase + TanStack Query à l'atelier 04.
 */
export interface MockBoard {
  id: string
  title: string
  description: string
  /** Classe Tailwind complète (écrite en entier pour que Tailwind la détecte). */
  color: string
  cards: number
  done: number
  members: string[]
  updated: string
}

export const MOCK_BOARDS: MockBoard[] = [
  {
    id: 'refonte-site',
    title: 'Refonte du site',
    description: 'Nouvelle charte, pages produits et tunnel de commande.',
    color: 'bg-emerald',
    cards: 12,
    done: 7,
    members: ['Souleymane Ba', 'Awa Diop', 'Moussa Fall'],
    updated: 'il y a 2 h',
  },
  {
    id: 'app-mobile',
    title: 'Application mobile',
    description: 'Version iOS et Android, synchronisation hors ligne.',
    color: 'bg-clay',
    cards: 8,
    done: 3,
    members: ['Souleymane Ba', 'Fatou Sarr'],
    updated: 'hier',
  },
  {
    id: 'marketing',
    title: 'Campagne marketing',
    description: 'Lancement, réseaux sociaux et newsletter de décembre.',
    color: 'bg-info',
    cards: 5,
    done: 1,
    members: ['Awa Diop', 'Ibrahima Ndiaye', 'Fatou Sarr', 'Souleymane Ba'],
    updated: 'il y a 3 jours',
  },
]

/** Retrouve un tableau provisoire par son identifiant d'URL. */
export function findMockBoard(id: string | undefined) {
  return MOCK_BOARDS.find((board) => board.id === id)
}
