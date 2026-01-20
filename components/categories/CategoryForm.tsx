"use client"

import React, { useEffect, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { Category } from '../../lib/localStorage'

type Props = {
  open: boolean
  onClose: () => void
  onSave: (c: Category) => void
  category?: Category | null
}

export default function CategoryForm({ open, onClose, onSave, category }: Props) {
  const [name, setName] = useState('')

  useEffect(() => {
    setName(category?.name ?? '')
  }, [category, open])

  function handleSave() {
    const obj: Category = { id: category?.id ?? String(Date.now()), name: name.trim() }
    onSave(obj)
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{category ? 'Editar categoría' : 'Nueva categoría'}</DialogTitle>
      <DialogContent>
        <TextField autoFocus margin="dense" label="Nombre" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSave} variant="contained">Guardar</Button>
      </DialogActions>
    </Dialog>
  )
}
