import { test, expect } from './fixtures'

test.describe('Categories CRUD', () => {
  test('create category', async ({ page }) => {
    const name = `Categoria ${Date.now()}`
    await page.goto('/categories')
    await page.getByRole('button', { name: 'add' }).click()
    await page.getByLabel('Nombre').fill(name)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(name)).toBeVisible()
  })

  test('edit category', async ({ page }) => {
    const name = `Categoria ${Date.now()}`
    const edited = `${name} Editada`
    await page.goto('/categories')
    await page.getByRole('button', { name: 'add' }).click()
    await page.getByLabel('Nombre').fill(name)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(name)).toBeVisible()

    const editButtons = page.getByLabel('editar')
    await editButtons.first().click()
    await page.getByLabel('Nombre').fill(edited)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(edited)).toBeVisible()
  })

  test('delete category', async ({ page }) => {
    const name = `Categoria ${Date.now()}`
    await page.goto('/categories')
    await page.getByRole('button', { name: 'add' }).click()
    await page.getByLabel('Nombre').fill(name)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(name)).toBeVisible()

    const deleteButtons = page.getByLabel('eliminar')
    await deleteButtons.first().click()
    await expect(page.getByText(name)).not.toBeVisible()
  })
})
