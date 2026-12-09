import { supabase } from '@/lib/supabase'
import type { Board, Column } from '@/types/database'
import type { BoardValues } from './schemas'

/** Tableau avec son nombre de cartes (agrégat calculé par Supabase). */
export interface BoardWithCount extends Board {
  cards: { count: number }[]
}

/** Tableau et ses colonnes triées. */
export interface BoardDetail extends Board {
  columns: Column[]
}

/** Liste des tableaux de l'utilisateur (RLS : uniquement les siens), du plus récent au plus ancien. */
export async function fetchBoards(): Promise<BoardWithCount[]> {
  const { data, error } = await supabase
    .from('boards')
    .select('*, cards(count)')
    .order('created_at', { ascending: false })
  if (error) throw new Error('Impossible de charger les tableaux.')
  return data as BoardWithCount[]
}

/** Un tableau et ses colonnes. Renvoie `null` s'il n'existe pas (ou n'appartient pas à l'utilisateur). */
export async function fetchBoard(boardId: string): Promise<BoardDetail | null> {
  const { data, error } = await supabase
    .from('boards')
    .select('*, columns(*)')
    .eq('id', boardId)
    .order('position', { referencedTable: 'columns' })
    .maybeSingle()
  if (error) throw new Error('Impossible de charger le tableau.')
  return data as BoardDetail | null
}

/** Crée un tableau (owner_id et colonnes par défaut sont ajoutés par la base). */
export async function createBoard(values: BoardValues): Promise<Board> {
  const { data, error } = await supabase.from('boards').insert(values).select().single()
  if (error) throw new Error('Impossible de créer le tableau.')
  return data as Board
}

/** Renomme / recolore un tableau. */
export async function updateBoard(boardId: string, values: BoardValues): Promise<Board> {
  const { data, error } = await supabase.from('boards').update(values).eq('id', boardId).select().single()
  if (error) throw new Error('Impossible de modifier le tableau.')
  return data as Board
}

/** Supprime un tableau (colonnes et cartes supprimées en cascade par la base). */
export async function deleteBoard(boardId: string): Promise<void> {
  const { error } = await supabase.from('boards').delete().eq('id', boardId)
  if (error) throw new Error('Impossible de supprimer le tableau.')
}
