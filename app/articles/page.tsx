"use client"

import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add'
import Snackbar from '@mui/material/Snackbar'
import { loadArticles, saveArticles, Article, loadCategories, loadBrands } from '../../lib/localStorage'
import ArticleTable from '../../components/articles/ArticleTable'
import ArticleForm from '../../components/articles/ArticleForm'

export default function Page() {
  const [articles, setArticles] = useState<Article[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [openForm, setOpenForm] = useState(false)
  const [editArticle, setEditArticle] = useState<Article | null>(null)
  const [snack, setSnack] = useState<string | null>(null)

  useEffect(() => {
    try {
      const list = loadArticles()
      setArticles(list)
    } catch (e) {
      setArticles([])
    }
  }, [])

  useEffect(() => {
    setCategories(loadCategories())
    setBrands(loadBrands())
  }, [])

  const displayArticles = articles.map((a) => ({
    ...a,
    categoryName: categories.find((c) => c.id === a.categoryId)?.name,
    brandName: brands.find((b) => b.id === a.brandId)?.name,
  }))

  function persist(list: Article[]) {
    setArticles(list)
    saveArticles(list)
  }

  function handleCreate() {
    setEditArticle(null)
    setOpenForm(true)
  }

  function handleSave(a: Article) {
    const exists = articles.find((x) => x.id === a.id)
    let next: Article[]
    if (exists) {
      next = articles.map((x) => (x.id === a.id ? a : x))
      setSnack('Artículo actualizado')
    } else {
      next = [a, ...articles]
      setSnack('Artículo creado')
    }
    persist(next)
  }

  function handleEdit(a: Article) {
    setEditArticle(a)
    setOpenForm(true)
  }

  function handleDelete(id: string) {
    const next = articles.filter((x) => x.id !== id)
    persist(next)
    setSnack('Artículo eliminado')
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Gestión de Artículos</Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Fab color="primary" aria-label="add" onClick={handleCreate} sx={{ mb: 2 }}>
          <AddIcon />
        </Fab>

        <ArticleTable articles={displayArticles as any} onEdit={handleEdit} onDelete={handleDelete} />

        <ArticleForm open={openForm} onClose={() => setOpenForm(false)} onSave={handleSave} article={editArticle} />

        <Snackbar
          open={!!snack}
          autoHideDuration={2000}
          message={snack || ''}
          onClose={() => setSnack(null)}
        />
      </Container>
    </>
  )
}
