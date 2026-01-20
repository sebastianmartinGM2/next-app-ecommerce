"use client"

import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Button from '@mui/material/Button'
import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add'
import Snackbar from '@mui/material/Snackbar'
import { loadCategories, saveCategories, Category } from '../../lib/localStorage'
import CategoryTable from '../../components/categories/CategoryTable'
import CategoryForm from '../../components/categories/CategoryForm'

export default function Page() {
  const [categories, setCategories] = useState<Category[]>([])
  const [openForm, setOpenForm] = useState(false)
  const [editCategory, setEditCategory] = useState<Category | null>(null)
  const [snack, setSnack] = useState<string | null>(null)

  useEffect(() => setCategories(loadCategories()), [])

  function persist(list: Category[]) {
    setCategories(list)
    saveCategories(list)
  }

  function handleCreate() {
    setEditCategory(null)
    setOpenForm(true)
  }

  function handleSave(c: Category) {
    const exists = categories.find((x) => x.id === c.id)
    let next: Category[]
    if (exists) {
      next = categories.map((x) => (x.id === c.id ? c : x))
      setSnack('Categoría actualizada')
    } else {
      next = [c, ...categories]
      setSnack('Categoría creada')
    }
    persist(next)
  }

  function handleEdit(c: Category) {
    setEditCategory(c)
    setOpenForm(true)
  }

  function handleDelete(id: string) {
    const next = categories.filter((x) => x.id !== id)
    persist(next)
    setSnack('Categoría eliminada')
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Fab color="primary" aria-label="add" onClick={handleCreate} sx={{ mb: 2 }}>
        <AddIcon />
      </Fab>

      <CategoryTable categories={categories} onEdit={handleEdit} onDelete={handleDelete} />

      <CategoryForm open={openForm} onClose={() => setOpenForm(false)} onSave={handleSave} category={editCategory} />

      <Snackbar open={!!snack} autoHideDuration={2000} message={snack || ''} onClose={() => setSnack(null)} />
    </Container>
  )
}
