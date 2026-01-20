"use client"

import React from 'react'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { Article } from '../../lib/localStorage'

type Props = {
  articles: Article[]
  onEdit: (a: Article) => void
  onDelete: (id: string) => void
}

export default function ArticleTable({ articles, onEdit, onDelete }: Props) {
  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Título</TableCell>
            <TableCell>Descripción</TableCell>
            <TableCell>Precio</TableCell>
            <TableCell>Categoría</TableCell>
            <TableCell>Marca</TableCell>
            <TableCell>SKU</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {articles.map((a) => (
            <TableRow key={a.id}>
              <TableCell>{a.title}</TableCell>
              <TableCell>{a.description}</TableCell>
              <TableCell>{a.price ?? '-'}</TableCell>
              <TableCell>{(a as any).categoryName ?? '-'}</TableCell>
              <TableCell>{(a as any).brandName ?? '-'}</TableCell>
              <TableCell>{a.sku ?? '-'}</TableCell>
              <TableCell align="right">
                <IconButton onClick={() => onEdit(a)} aria-label="editar">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => onDelete(a.id)} aria-label="eliminar">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
