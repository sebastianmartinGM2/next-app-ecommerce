"use client"

import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add'
import Snackbar from '@mui/material/Snackbar'
import { loadBrands, saveBrands, Brand } from '../../lib/localStorage'
import BrandTable from '../../components/brands/BrandTable'
import BrandForm from '../../components/brands/BrandForm'

export default function Page() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [openForm, setOpenForm] = useState(false)
  const [editBrand, setEditBrand] = useState<Brand | null>(null)
  const [snack, setSnack] = useState<string | null>(null)

  useEffect(() => setBrands(loadBrands()), [])

  function persist(list: Brand[]) {
    setBrands(list)
    saveBrands(list)
  }

  function handleCreate() {
    setEditBrand(null)
    setOpenForm(true)
  }

  function handleSave(c: Brand) {
    const exists = brands.find((x) => x.id === c.id)
    let next: Brand[]
    if (exists) {
      next = brands.map((x) => (x.id === c.id ? c : x))
      setSnack('Marca actualizada')
    } else {
      next = [c, ...brands]
      setSnack('Marca creada')
    }
    persist(next)
  }

  function handleEdit(c: Brand) {
    setEditBrand(c)
    setOpenForm(true)
  }

  function handleDelete(id: string) {
    const next = brands.filter((x) => x.id !== id)
    persist(next)
    setSnack('Marca eliminada')
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Fab color="primary" aria-label="add" onClick={handleCreate} sx={{ mb: 2 }}>
        <AddIcon />
      </Fab>

      <BrandTable brands={brands} onEdit={handleEdit} onDelete={handleDelete} />

      <BrandForm open={openForm} onClose={() => setOpenForm(false)} onSave={handleSave} brand={editBrand} />

      <Snackbar open={!!snack} autoHideDuration={2000} message={snack || ''} onClose={() => setSnack(null)} />
    </Container>
  )
}
