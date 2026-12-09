import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { Button } from './Button'
import { Input } from './Input'
import { Modal } from './Modal'

const meta = preview.meta({
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
})

/** Formulaire dans une modale : création d'un tableau. */
function FormExample() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  return (
    <>
      <Button onClick={() => setOpen(true)}>Nouveau tableau</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Nouveau tableau"
        description="Donne un nom à ton tableau, tu pourras le modifier plus tard."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button onClick={() => setOpen(false)} disabled={name.trim() === ''}>
              Créer
            </Button>
          </>
        }
      >
        <Input label="Nom du tableau" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
      </Modal>
    </>
  )
}

/** Confirmation d'une action destructive. */
function ConfirmExample() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Supprimer le tableau
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Supprimer « Refonte du site » ?"
        description="Ses 12 cartes seront supprimées. Tu pourras annuler pendant 5 secondes."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Annuler
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Supprimer
            </Button>
          </>
        }
      />
    </>
  )
}

export const Form = meta.story({ render: () => <FormExample /> })
export const Confirm = meta.story({ render: () => <ConfirmExample /> })
