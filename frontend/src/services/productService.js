
import products from '../data/products.json'
import categories from '../data/categories.json'

// Get all products
export const getAllProducts = () => {
  return products
}

// Get a product by its ID
export const getProductById = (productId) => {
  return products.find((product) => product.id === productId)
}

// Get a product by its slug
export const getProductBySlug = (slug) => {
  return products.find((product) => product.slug === slug)
}

// Get featured products
export const getFeaturedProducts = () => {
  return products.filter((product) => product.isFeatured)
}

// Get products by category
export const getProductsByCategory = (categoryId) => {
  return products.filter(
    (product) => product.categoryId === categoryId
  )
}

// Search products by name, brand, description or tags
export const searchProducts = (query) => {
  const searchTerm = query.trim().toLowerCase()

  if (!searchTerm) {
    return []
  }

  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.brand,
      product.description,
      ...product.tags,
    ].join(' ').toLowerCase()

    return searchableText.includes(searchTerm)
  })
}

// Get all categories
export const getAllCategories = () => {
  return categories
}

// Get a category by its ID
export const getCategoryById = (categoryId) => {
  return categories.find((category) => category.id === categoryId)
}

// Calculate discount percentage
export const getDiscountPercentage = (product) => {
  if (!product || product.mrp <= 0 || product.price >= product.mrp) {
    return 0
  }

  return Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  )
}

// Get unique product brands
export const getAllBrands = () => {
  return [...new Set(products.map((product) => product.brand))].sort()
}
