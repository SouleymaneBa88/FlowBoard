import { LayoutDashboard, LogOut, Moon, PanelLeftClose, PanelLeftOpen, SquareKanban, Sun } from 'lucide-react'
import { NavLink } from 'react-router'
import { Logo } from '@/components/brand/Logo'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { signOut } from '@/features/auth/api'
import { useAuthStore } from '@/features/auth/authStore'
import { MOCK_BOARDS } from '@/features/boards/mockBoards'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'

/** Entrées de la navigation principale. `end` : actif seulement sur l'URL exacte. */
const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/boards', label: 'Tableaux', icon: SquareKanban, end: true },
]

export interface SidebarProps {
  /** Affiche seulement les icônes (desktop). */
  collapsed?: boolean
  /** Replie / déplie la sidebar. Absent sur mobile. */
  onToggleCollapse?: () => void
  /** Appelé après un clic sur un lien (ferme le menu mobile). */
  onNavigate?: () => void
}

/** Lien de navigation : pastille verte à gauche et fond teinté quand il est actif. */
const navLinkClass = (collapsed: boolean) =>
  ({ isActive }: { isActive: boolean }) =>
    cn(
      'group relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-text-muted',
      'transition-colors duration-200 hover:bg-surface-muted hover:text-text',
      'before:absolute before:top-2 before:bottom-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-emerald before:opacity-0 before:transition-opacity',
      isActive && 'bg-primary-soft text-text before:opacity-100 [&>svg]:text-primary',
      collapsed && 'justify-center px-0',
    )

/**
 * Contenu de la barre latérale : logo, navigation, tableaux récents, thème, repli et profil.
 * Utilisée dans la colonne desktop et dans le menu mobile.
 */
export function Sidebar({ collapsed = false, onToggleCollapse, onNavigate }: SidebarProps) {
  const { theme, setTheme, toggleTheme } = useTheme()
  const user = useAuthStore((state) => state.user)
  const displayName = (user?.user_metadata.full_name as string | undefined) ?? user?.email ?? ''
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <nav aria-label="Navigation principale" className="flex h-full flex-col gap-6 overflow-y-auto p-3">
      <NavLink
        to="/"
        onClick={onNavigate}
        aria-label="FlowBoard, accueil"
        className={cn('flex h-12 items-center rounded-lg px-2 text-text', collapsed && 'justify-center px-0')}
      >
        <Logo compact={collapsed} />
      </NavLink>

      <div className="flex flex-col gap-1">
        <p className={cn('px-3 pb-1 text-[0.7rem] font-medium tracking-[0.18em] text-text-muted uppercase', collapsed && 'sr-only')}>
          Espace de travail
        </p>
        <ul className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} onClick={onNavigate} title={collapsed ? label : undefined} className={navLinkClass(collapsed)}>
                <Icon className="size-[1.15rem] shrink-0 transition-colors" aria-hidden="true" />
                <span className={cn(collapsed && 'sr-only')}>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {!collapsed && (
        <div className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-[0.7rem] font-medium tracking-[0.18em] text-text-muted uppercase">Tableaux récents</p>
          <ul className="flex flex-col gap-0.5">
            {MOCK_BOARDS.map((board) => (
              <li key={board.id}>
                <NavLink to={`/boards/${board.id}`} onClick={onNavigate} className={navLinkClass(false)}>
                  <span className={cn('size-2.5 shrink-0 rounded-[3px]', board.color)} aria-hidden="true" />
                  <span className="truncate">{board.title}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex flex-col gap-2">
        {collapsed ? (
          <Button variant="ghost" onClick={toggleTheme} title="Changer de thème" aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'} className="h-10 w-full px-0">
            {theme === 'dark' ? <Sun className="size-[1.15rem]" aria-hidden="true" /> : <Moon className="size-[1.15rem]" aria-hidden="true" />}
          </Button>
        ) : (
          <div role="group" aria-label="Thème" className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1">
            {(
              [
                { value: 'light', label: 'Clair', icon: Sun },
                { value: 'dark', label: 'Sombre', icon: Moon },
              ] as const
            ).map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
                className={cn(
                  'flex h-8 cursor-pointer items-center justify-center gap-2 rounded-md text-xs font-medium text-text-muted transition-all duration-200 hover:text-text',
                  theme === value && 'bg-surface text-text shadow-card',
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        )}

        {onToggleCollapse && (
          <Button
            variant="ghost"
            onClick={onToggleCollapse}
            aria-expanded={!collapsed}
            title={collapsed ? 'Déplier le menu' : undefined}
            className={cn('h-10 justify-start gap-3 px-3', collapsed && 'justify-center px-0')}
          >
            <CollapseIcon className="size-[1.15rem] shrink-0" aria-hidden="true" />
            <span className={cn(collapsed && 'sr-only')}>{collapsed ? 'Déplier le menu' : 'Replier le menu'}</span>
          </Button>
        )}

        <div
          className={cn(
            'flex items-center gap-3 rounded-xl border border-border bg-surface-muted/60 p-2',
            collapsed && 'flex-col border-transparent bg-transparent p-0',
          )}
        >
          <Avatar name={displayName || '?'} />
          <div className={cn('min-w-0 flex-1', collapsed && 'sr-only')}>
            <p className="truncate text-sm font-medium">{displayName}</p>
            <p className="truncate text-xs text-text-muted">{user?.email}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={signOut} aria-label="Se déconnecter" title="Se déconnecter">
            <LogOut className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
