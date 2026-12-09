/**
 * Types des tables Supabase (alignés sur supabase/migrations).
 * Pourront être générés automatiquement avec `supabase gen types typescript`.
 */
export type LabelColor = 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

export interface Board {
  id: string
  owner_id: string
  title: string
  color: LabelColor
  created_at: string
  updated_at: string
}

export interface Column {
  id: string
  board_id: string
  owner_id: string
  title: string
  position: number
  created_at: string
}

export interface Card {
  id: string
  board_id: string
  column_id: string
  owner_id: string
  title: string
  description: string | null
  label: LabelColor | null
  due_date: string | null
  position: number
  created_at: string
  updated_at: string
}
