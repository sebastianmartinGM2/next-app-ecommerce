import base, { expect } from '@playwright/test'

export const test = base.extend<{
  ensureCategory: (name?: string) => Promise<void>
  ensureBrand: (name?: string) => Promise<void>
  ensureArticle: (title?: string) => Promise<string>
}>({
  ensureCategory: async ({ page }, use) => {
    await use(async (name = 'Categoria Playwright') => {
      await page.goto('/categories')
      const count = await page.locator(`text=${name}`).count()
      if (!count) {
        await page.getByRole('button', { name: 'add' }).click()
        await page.getByLabel('Nombre').fill(name)
        await page.getByRole('button', { name: 'Guardar' }).click()
        await expect(page.getByText(name)).toBeVisible()
      }
    })
  },

  ensureBrand: async ({ page }, use) => {
    await use(async (name = 'Marca Playwright') => {
      await page.goto('/brands')
      const count = await page.locator(`text=${name}`).count()
      if (!count) {
        await page.getByRole('button', { name: 'add' }).click()
        await page.getByLabel('Nombre').fill(name)
        await page.getByRole('button', { name: 'Guardar' }).click()
        await expect(page.getByText(name)).toBeVisible()
      }
    })
  },

  ensureArticle: async ({ page }, use) => {
    await use(async (title = `Articulo ${Date.now()}`) => {
      await page.goto('/articles')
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
      return title
    })
  },
})

export { expect }
