import { LayoutDashboard, Moon, PanelLeftClose, PanelLeftOpen, SquareKanban, Sun } from 'lucide-react'
import { NavLink } from 'react-router'
import { Button } from '@/components/ui/Button'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

/** Entrées de la navigation principale. `end` : actif seulement sur l'URL exacte. */
const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/boards', label: 'Tableaux', icon: SquareKanban, end: false },
]

export interface SidebarProps {
  /** Affiche seulement les icônes (desktop). */
  collapsed?: boolean
  /** Replie / déplie la sidebar. Absent sur mobile. */
  onToggleCollapse?: () => void
  /** Appelé après un clic sur un lien (ferme le menu mobile). */
  onNavigate?: () => void
}

/**
 * Contenu de la barre latérale : logo, navigation principale, thème et repli.
 * Utilisée dans la colonne desktop et dans le menu mobile.
 */
export function Sidebar({ collapsed = false, onToggleCollapse, onNavigate }: SidebarProps) {
  const { theme, toggleTheme } = useTheme()
  const ThemeIcon = theme === 'dark' ? Sun : Moon
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <nav aria-label="Navigation principale" className="flex h-full flex-col gap-4 p-3">
      <div className={cn('flex h-10 items-center gap-2 px-2', collapsed && 'justify-center px-0')}>
        <div className="size-8 shrink-0 rounded-md bg-primary" aria-hidden="true" />
        <span className={cn('text-lg font-semibold', collapsed && 'sr-only')}>FlowBoard</span>
      </div>

      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              onClick={onNavigate}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                cn(
                  'flex h-10 items-center gap-3 rounded-md px-3 text-sm font-semibold text-text-muted',
                  'transition-colors hover:bg-surface-muted hover:text-text',
                  isActive && 'bg-surface-muted text-text [&>svg]:text-primary',
                  collapsed && 'justify-center px-0',
                )
              }
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className={cn(collapsed && 'sr-only')}>{label}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-1">
        <Button
          variant="ghost"
          onClick={toggleTheme}
          title={collapsed ? 'Changer de thème' : undefined}
          className={cn('justify-start gap-3 px-3 text-text-muted', collapsed && 'justify-center px-0')}
        >
          <ThemeIcon className="size-5 shrink-0" aria-hidden="true" />
          <span className={cn(collapsed && 'sr-only')}>{theme === 'dark' ? 'Mode clair' : 'Mode sombre'}</span>
        </Button>

        {onToggleCollapse && (
          <Button
            variant="ghost"
            onClick={onToggleCollapse}
            aria-expanded={!collapsed}
            title={collapsed ? 'Déplier le menu' : undefined}
            className={cn('justify-start gap-3 px-3 text-text-muted', collapsed && 'justify-center px-0')}
          >
            <CollapseIcon className="size-5 shrink-0" aria-hidden="true" />
            <span className={cn(collapsed && 'sr-only')}>{collapsed ? 'Déplier le menu' : 'Replier le menu'}</span>
          </Button>
        )}
      </div>
    </nav>
  )
}
