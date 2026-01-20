import { test, expect } from './fixtures'

test.describe('Articles CRUD', () => {
  test.beforeEach(async ({ ensureCategory, ensureBrand }) => {
    await ensureCategory()
    await ensureBrand()
  })

  test('create article', async ({ page }) => {
    await page.goto('/articles')
    const title = `Articulo ${Date.now()}`
    await page.getByLabel('add').click()
    await page.getByLabel('Título').fill(title)
    await page.getByLabel('Descripción').fill('Descripción de prueba')
    await page.getByLabel('Precio').fill('9.99')
    await page.getByLabel('Categoría').click()
    await page.getByRole('option').first().click()
    await page.getByLabel('Marca').click()
    await page.getByRole('option').first().click()
    await page.getByLabel('SKU (opcional)').fill('SKU-123')
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(title)).toBeVisible()
  })

  test('edit article', async ({ page, ensureArticle }) => {
    const title = await ensureArticle()
    const edited = `${title} Editado`

    await page.goto('/articles')
    const editButtons = page.getByLabel('editar')
    await editButtons.first().click()
    await page.getByLabel('Título').fill(edited)
    await page.getByRole('button', { name: 'Guardar' }).click()
    await expect(page.getByText(edited)).toBeVisible()
  })

  test('delete article', async ({ page, ensureArticle }) => {
    const title = await ensureArticle()

    await page.goto('/articles')
    const deleteButtons = page.getByLabel('eliminar')
    await deleteButtons.first().click()
    await expect(page.getByText(title)).not.toBeVisible()
  })
})
