import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combine des classes CSS en gérant les conditions et les conflits Tailwind.
 *
 * 1. `clsx` assemble les classes et ignore les valeurs fausses
 *    (`false`, `null`, `undefined`, `''`).
 * 2. `twMerge` résout les conflits Tailwind : en cas de doublon sur la même
 *    propriété, la dernière classe l'emporte (`px-4` puis `px-8` → `px-8`).
 *
 * @param inputs - Chaînes, objets `{ classe: condition }` ou tableaux.
 * @returns Une chaîne de classes propre, sans doublon contradictoire.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-primary', className)
 * cn('rounded-md', { 'opacity-50': disabled })
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
