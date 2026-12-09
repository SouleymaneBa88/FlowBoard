import { X } from 'lucide-react'
import { useEffect, useId, useRef, type MouseEvent, type ReactNode, type SyntheticEvent } from 'react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

/** Props de la Modal. */
export interface ModalProps {
  /** Modale ouverte ou fermée (contrôlée par le parent). */
  open: boolean
  /** Appelé quand l'utilisateur demande la fermeture : Échap, bouton ✕ ou clic sur le fond. */
  onClose: () => void
  /** Titre affiché et annoncé par les lecteurs d'écran. */
  title: string
  /** Texte secondaire sous le titre. */
  description?: string
  /** Contenu principal. */
  children?: ReactNode
  /** Actions en bas de la modale (ex. boutons Annuler / Valider). */
  footer?: ReactNode
  /** Classes supplémentaires pour la boîte de dialogue. */
  className?: string
}

/**
 * Fenêtre modale accessible, basée sur l'élément natif `<dialog>`.
 *
 * Le navigateur gère : focus piégé dans la modale, touche Échap,
 * fond assombri et retour du focus sur l'élément d'origine à la fermeture.
 *
 * @example
 * const [open, setOpen] = useState(false)
 * <Button onClick={() => setOpen(true)}>Nouveau tableau</Button>
 * <Modal open={open} onClose={() => setOpen(false)} title="Nouveau tableau"
 *   footer={<Button onClick={create}>Créer</Button>}>
 *   <Input label="Nom" />
 * </Modal>
 */
export function Modal({ open, onClose, title, description, children, footer, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // Synchronise la prop `open` (React) avec l'état du <dialog> (navigateur).
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Échap : on laisse le parent décider (sinon React croirait la modale encore ouverte).
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault()
    onClose()
  }

  // Un clic dont la cible est le <dialog> lui-même = clic sur le fond (hors du contenu).
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className={cn(
        'm-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-border bg-surface p-0 text-text shadow-raised',
        'open:animate-pop backdrop:bg-ink/60 backdrop:backdrop-blur-sm',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 p-6 pb-4">
        <div className="flex flex-col gap-1">
          <h2 id={titleId} className="text-xl font-medium tracking-tight">
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className="text-sm text-text-muted">
              {description}
            </p>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Fermer" className="-mt-1 -mr-2">
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {children && <div className="px-6 pb-6">{children}</div>}

      {footer && (
        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-border bg-surface-muted/50 px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  )
}
