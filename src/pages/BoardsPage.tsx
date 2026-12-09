import { Search, SearchX } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { BoardProgress, MemberStack } from '@/features/boards/BoardMeta'
import { MOCK_BOARDS } from '@/features/boards/mockBoards'
import { cn } from '@/lib/cn'

/** Compare sans tenir compte des majuscules ni des accents (« refonte » trouve « Refonte »). */
const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/** Liste des tableaux de l'utilisateur, avec recherche instantanée. */
export function BoardsPage() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const boards = MOCK_BOARDS.filter((board) =>
    normalize(`${board.title} ${board.description}`).includes(normalize(deferredQuery.trim())),
  )

  return (
    <>
      <title>Tableaux · FlowBoard</title>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Espace de travail"
          title="Tableaux"
          description="Choisis un tableau pour voir et organiser ses cartes."
        />

        <div className="max-w-sm">
          <Input
            label="Rechercher un tableau"
            hideLabel
            type="search"
            placeholder="Rechercher un tableau…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leadingIcon={<Search />}
          />
        </div>

        <p className="sr-only" role="status">
          {`${boards.length} tableau${boards.length > 1 ? 'x' : ''} affiché${boards.length > 1 ? 's' : ''}`}
        </p>

        {boards.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border-strong px-6 py-16 text-center">
            <SearchX className="size-8 text-text-muted" aria-hidden="true" />
            <p className="font-medium">Aucun tableau ne correspond à « {query} »</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="cursor-pointer text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Effacer la recherche
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board, index) => (
              <li key={board.id} className="animate-enter" style={{ animationDelay: `${index * 60}ms` }}>
                <Card
                  interactive
                  className="relative flex h-full flex-col overflow-hidden has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary"
                >
                  <div className={cn('h-1.5', board.color)} aria-hidden="true" />
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h2 className="text-lg font-medium tracking-tight">
                      <Link to={`/boards/${board.id}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                        {board.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-text-muted">{board.description}</p>
                  </div>
                  <div className="space-y-4 border-t border-border px-5 py-4">
                    <BoardProgress done={board.done} total={board.cards} />
                    <div className="flex items-center justify-between">
                      <MemberStack members={board.members} />
                      <span className="text-xs text-text-muted">
                        {board.done}/{board.cards} cartes
                      </span>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
