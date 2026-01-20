"use client"

import * as React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Box from '@mui/material/Box'
import Link from 'next/link'

export default function NavMenu() {
  const [open, setOpen] = React.useState(false)

  const pages = [
    { href: '/', label: 'Inicio' },
    { href: '/articles', label: 'Artículos' },
    { href: '/categories', label: 'Categorías' },
    { href: '/brands', label: 'Marcas' },
  ]

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Tienda
          </Typography>
          {pages.map((p) => (
            <Button color="inherit" key={p.href} component={Link} href={p.href}>
              {p.label}
            </Button>
          ))}
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={() => setOpen(false)}>
          <List>
            {pages.map((p) => (
              <ListItem key={p.href} disablePadding>
                <ListItemButton component={Link} href={p.href}>
                  <ListItemText primary={p.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}
