import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { Sidebar } from './Sidebar'

/** Clé de stockage : la sidebar reste repliée d'une visite à l'autre si on l'a voulu. */
const COLLAPSED_KEY = 'flowboard-sidebar-collapsed'

/**
 * Structure des pages privées : sidebar repliable (desktop), menu coulissant (mobile)
 * et zone de contenu où s'affiche la page de la route active (`<Outlet />`).
 */
export function AppLayout() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSED_KEY) === 'true')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    localStorage.setItem(COLLAPSED_KEY, String(collapsed))
  }, [collapsed])

  // Menu mobile : Échap le ferme (écoute active seulement quand il est ouvert).
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <div className="flex min-h-dvh">
      <a
        href="#contenu"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-transform focus:translate-y-0"
      >
        Aller au contenu
      </a>

      {/* Desktop : colonne fixe, repliable */}
      <aside
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0 border-r border-border bg-surface transition-[width] duration-300 ease-out md:block',
          collapsed ? 'w-[4.5rem]' : 'w-64',
        )}
      >
        <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((c) => !c)} />
      </aside>

      {/* Mobile : menu coulissant au-dessus du contenu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Fermer le menu"
            className="absolute inset-0 animate-fade bg-ink/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            id="mobile-nav"
            className="relative h-full w-72 animate-[enter_300ms_var(--ease-out-soft)_both] border-r border-border bg-surface shadow-raised"
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label="Fermer le menu"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 z-10"
            >
              <X className="size-4" aria-hidden="true" />
            </Button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-surface/80 px-4 backdrop-blur-md md:hidden">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Ouvrir le menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </Button>
          <Link to="/" className="flex items-center gap-2 text-text" aria-label="FlowBoard, accueil">
            <LogoMark className="h-6" />
            <span className="text-sm font-medium tracking-[0.18em] uppercase">
              Flow<span className="text-emerald">Board</span>
            </span>
          </Link>
          <span className="size-9" aria-hidden="true" />
        </header>

        <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
          {/* La clé rejoue l'animation d'entrée à chaque changement de page. */}
          <div key={pathname} className="mx-auto w-full max-w-6xl animate-enter px-4 py-8 sm:px-8 sm:py-12">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
