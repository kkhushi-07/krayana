
import fs from 'node:fs'
import path from 'node:path'

const dataPath = path.join(process.cwd(), 'src', 'data')

const products = JSON.parse(
  fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8')
)

const categories = JSON.parse(
  fs.readFileSync(path.join(dataPath, 'categories.json'), 'utf8')
)

const errors = []

const categoryIds = new Set(categories.map(category => category.id))
const productIds = new Set()
const productSlugs = new Set()
const productSkus = new Set()

products.forEach((product, index) => {
  const label = `Product ${index + 1} (${product.id || 'Missing ID'})`

  if (!product.id || productIds.has(product.id)) {
    errors.push(`${label}: Missing or duplicate ID`)
  }
  productIds.add(product.id)

  if (!product.slug || productSlugs.has(product.slug)) {
    errors.push(`${label}: Missing or duplicate slug`)
  }
  productSlugs.add(product.slug)

  if (!product.sku || productSkus.has(product.sku)) {
    errors.push(`${label}: Missing or duplicate SKU`)
  }
  productSkus.add(product.sku)

  if (!categoryIds.has(product.categoryId)) {
    errors.push(`${label}: Invalid category ID`)
  }

  if (
    typeof product.price !== 'number' ||
    typeof product.mrp !== 'number' ||
    product.price <= 0 ||
    product.mrp < product.price
  ) {
    errors.push(`${label}: Invalid price or MRP`)
  }

  if (
    !product.rating ||
    product.rating.average < 0 ||
    product.rating.average > 5
  ) {
    errors.push(`${label}: Invalid rating`)
  }

  if (
    !product.inventory ||
    !Number.isInteger(product.inventory.quantity) ||
    product.inventory.quantity < 0
  ) {
    errors.push(`${label}: Invalid inventory quantity`)
  }

  if (!Array.isArray(product.images) || product.images.length === 0) {
    errors.push(`${label}: Missing product images`)
  }
})

console.log('\nKRAYANA DATASET VALIDATION')
console.log('--------------------------')
console.log('Total categories:', categories.length)
console.log('Total products:', products.length)
console.log('Unique product IDs:', productIds.size)

if (errors.length > 0) {
  console.error('\nValidation failed:')
  errors.forEach(error => console.error('❌', error))
  process.exitCode = 1
} else {
  console.log('\n✅ All product data checks passed!')
}
