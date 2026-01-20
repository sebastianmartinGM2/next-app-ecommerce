import { test, expect } from './fixtures'

test.describe('Brands CRUD', () => {
  test('create brand', async ({ page }) => {
    const name = `Marca ${Date.now()}`
    await page.goto('/brands')
    await page.getByRole('button', { name: 'add' }).click()
    await page.getByLabel('Nombre').fill(name)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(name)).toBeVisible()
  })

  test('edit brand', async ({ page }) => {
    const name = `Marca ${Date.now()}`
    const edited = `${name} Editada`
    await page.goto('/brands')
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

  test('delete brand', async ({ page }) => {
    const name = `Marca ${Date.now()}`
    await page.goto('/brands')
    await page.getByRole('button', { name: 'add' }).click()
    await page.getByLabel('Nombre').fill(name)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(name)).toBeVisible()

    const deleteButtons = page.getByLabel('eliminar')
    await deleteButtons.first().click()
    await expect(page.getByText(name)).not.toBeVisible()
  })
})
