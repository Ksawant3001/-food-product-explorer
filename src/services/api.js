import axios from "axios"

const BASE_URL = "https://world.openfoodfacts.org"

const productCache = new Map()
const listCache = new Map()
const categoryCache = new Map()

let categoriesCache = null

const formatCategoryName = (slug) => {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

const mapProduct = (item) => ({
  code: item.code,

  name:
    item.product_name_en ||
    item.product_name ||
    "Unknown Product",

  brand: item.brands || "Unknown Brand",

  category:
  formatCategoryName(
    item.categories_tags?.find((tag) => tag.startsWith("en:"))
      ?.replace("en:", "")
  ) || "Uncategorized",

  image: item.image_url || null,

  ingredients:
    item.ingredients_text_en ||
    item.ingredients_text ||
    "No ingredients available",

  grade: item.nutriscore_grade || "unknown"
})

export const fetchProducts = async (page = 1, searchTerm = "snacks") => {
  const cacheKey = `search-${page}-${searchTerm}`

  if (listCache.has(cacheKey)) {
    return listCache.get(cacheKey)
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/cgi/search.pl`,
      {
        params: {
          search_terms: searchTerm,
          page,
          page_size: 12,
          json: true,
          lc: "en"
        }
      }
    )

    const rawProducts = response.data.products || []
    const products = rawProducts.map(mapProduct)

    listCache.set(cacheKey, products)
    return products

  } catch (error) {
    console.error("Search API Error:", error)
    return []
  }
}

export const fetchProductByBarcode = async (barcode) => {
  if (productCache.has(barcode)) {
    return productCache.get(barcode)
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/api/v0/product/${barcode}.json`,
      { params: { lc: "en" } }
    )

    if (response.data.status !== 1) return null

    const item = response.data.product

    const product = {
      ...mapProduct(item),

      labels:
        item.labels_en ||
        item.labels ||
        "No labels available",

      nutriments: item.nutriments || {}
    }

    productCache.set(barcode, product)
    return product

  } catch (error) {
    console.error("Barcode API Error:", error)
    return null
  }
}

export const fetchCategories = async () => {

  if (categoriesCache) return categoriesCache

  try {
    const response = await axios.get(
      `${BASE_URL}/cgi/search.pl`,
      {
        params: {
          search_terms: "",
          page_size: 20,
          json: true,
          lc: "en"
        }
      }
    )

    const products = response.data.products || []
    const categorySet = new Set()

    products.forEach((product) => {
      product.categories_tags?.forEach((tag) => {
        if (tag.startsWith("en:")) {
          const rawSlug = tag.replace("en:", "")
          categorySet.add(rawSlug)
        }
      })
    })

    const categories = Array.from(categorySet)
      .slice(0, 10)
      .map((slug) => ({
        label: formatCategoryName(slug),
        value: slug
      }))

    categoriesCache = categories
    return categories

  } catch (error) {
    console.error("Categories API Error:", error)
    return []
  }
}

export const fetchProductsByCategory = async (category, page = 1) => {
  const cacheKey = `category-${category}-${page}`

  if (categoryCache.has(cacheKey)) {
    return categoryCache.get(cacheKey)
  }

  try {
    const response = await axios.get(
      `${BASE_URL}/category/${category}.json`,
      {
        params: {
          page,
          page_size: 12,
          lc: "en"
        }
      }
    )

    const rawProducts = response.data.products || []
    const products = rawProducts.map(mapProduct)

    categoryCache.set(cacheKey, products)
    return products

  } catch (error) {
    console.error("Category API Error:", error)
    return []
  }
}