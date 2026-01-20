"use client"

import React, { useEffect, useState } from 'react'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import Button from '@mui/material/Button'
import { Article, Category, Brand, loadCategories, loadBrands } from '../../lib/localStorage'

type Props = {
  open: boolean
  onClose: () => void
  onSave: (article: Article) => void
  article?: Article | null
}

export default function ArticleForm({ open, onClose, onSave, article }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState<string>('')
  const [categoryId, setCategoryId] = useState<string>('')
  const [brandId, setBrandId] = useState<string>('')
  const [sku, setSku] = useState<string>('')
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])

  useEffect(() => {
    if (article) {
      setTitle(article.title)
      setDescription(article.description || '')
      setPrice(article.price != null ? String(article.price) : '')
      setCategoryId(article.categoryId ?? '')
      setBrandId(article.brandId ?? '')
      setSku(article.sku ?? '')
    } else {
      setTitle('')
      setDescription('')
      setPrice('')
      setCategoryId('')
      setBrandId('')
      setSku('')
    }
  }, [article, open])

  useEffect(() => {
    setCategories(loadCategories())
    setBrands(loadBrands())
  }, [open])

  function handleSave() {
    const obj: Article = {
      id: article?.id ?? String(Date.now()),
      title: title.trim(),
      description: description.trim(),
      price: price ? Number(price) : undefined,
      categoryId: categoryId,
      brandId: brandId,
      sku: sku ? sku.trim() : undefined,
    }
    onSave(obj)
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>{article ? 'Editar artículo' : 'Nuevo artículo'}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Título"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <FormControl fullWidth margin="dense">
          <InputLabel id="category-label">Categoría</InputLabel>
          <Select
            labelId="category-label"
            label="Categoría"
            value={categoryId}
            onChange={(e) => setCategoryId(String(e.target.value))}
            required
          >
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth margin="dense">
          <InputLabel id="brand-label">Marca</InputLabel>
          <Select
            labelId="brand-label"
            label="Marca"
            value={brandId}
            onChange={(e) => setBrandId(String(e.target.value))}
            required
          >
            {brands.map((b) => (
              <MenuItem key={b.id} value={b.id}>
                {b.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          margin="dense"
          label="SKU (opcional)"
          fullWidth
          value={sku}
          onChange={(e) => setSku(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Descripción"
          fullWidth
          multiline
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <TextField
          margin="dense"
          label="Precio"
          type="number"
          fullWidth
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSave} variant="contained">
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  )
}
