export const STORAGE_KEYS = {
  articles: 'articles_v1',
  categories: 'categories_v1',
  brands: 'brands_v1',
}

export type Category = {
  id: string
  name: string
}

export type Brand = {
  id: string
  name: string
}

export type Article = {
  id: string
  title: string
  description?: string
  price?: number
  categoryId: string
  brandId: string
  sku?: string
}

function loadGeneric<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return []
    return JSON.parse(raw) as T[]
  } catch (e) {
    console.error('loadGeneric error', e)
    return []
  }
}

function saveGeneric<T>(key: string, items: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items))
  } catch (e) {
    console.error('saveGeneric error', e)
  }
}

export function loadArticles(): Article[] {
  return loadGeneric<Article>(STORAGE_KEYS.articles)
}

export function saveArticles(articles: Article[]) {
  saveGeneric<Article>(STORAGE_KEYS.articles, articles)
}

export function loadCategories(): Category[] {
  return loadGeneric<Category>(STORAGE_KEYS.categories)
}

export function saveCategories(categories: Category[]) {
  saveGeneric<Category>(STORAGE_KEYS.categories, categories)
}

export function loadBrands(): Brand[] {
  return loadGeneric<Brand>(STORAGE_KEYS.brands)
}

export function saveBrands(brands: Brand[]) {
  saveGeneric<Brand>(STORAGE_KEYS.brands, brands)
}
