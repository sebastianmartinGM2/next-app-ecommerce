import { test, expect } from './fixtures'

test('smoke end-to-end: categories -> brands -> article flow', async ({ page, ensureCategory, ensureBrand }) => {
  // Ensure fixtures
  await ensureCategory('Smoke Categoria')
  await ensureBrand('Smoke Marca')

  // Create article
  await page.goto('/articles')
  const title = `Smoke Art ${Date.now()}`
  await page.getByLabel('add').click()
  await page.getByLabel('Título').fill(title)
  await page.getByLabel('Descripción').fill('Smoke description')
  await page.getByLabel('Precio').fill('19.99')
  await page.getByLabel('Categoría').click()
  await page.getByRole('option', { name: 'Smoke Categoria' }).click()
  await page.getByLabel('Marca').click()
  await page.getByRole('option', { name: 'Smoke Marca' }).click()
  await page.getByLabel('SKU (opcional)').fill('SMK-1')
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByText(title)).toBeVisible()

  // Edit article
  const editButtons = page.getByLabel('editar')
  await editButtons.first().click()
  await page.getByLabel('Título').fill(`${title} Upd`)
  await page.getByRole('button', { name: 'Guardar' }).click()
  await expect(page.getByText(`${title} Upd`)).toBeVisible()

  // Delete article
  const deleteButtons = page.getByLabel('eliminar')
  await deleteButtons.first().click()
  await expect(page.getByText(`${title} Upd`)).not.toBeVisible()
})
