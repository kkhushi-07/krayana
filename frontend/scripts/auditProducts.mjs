
import fs from 'node:fs'
import path from 'node:path'

const dataPath = path.join(process.cwd(), 'src', 'data')

const products = JSON.parse(
  fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8')
)

function findDuplicates(field) {
  const counts = new Map()

  products.forEach((product) => {
    const value = String(product[field] ?? '')
      .trim()
      .toLowerCase()

    if (value) {
      counts.set(value, (counts.get(value) || 0) + 1)
    }
  })

  return [...counts.entries()].filter(([, count]) => count > 1)
}

const fields = ['id', 'sku', 'slug', 'name']
let hasDuplicates = false

console.log('\nKRAYANA DUPLICATE PRODUCT AUDIT')
console.log('--------------------------------')

console.log('Total products:', products.length)

fields.forEach((field) => {
  const duplicates = findDuplicates(field)

  console.log(`\nChecking ${field.toUpperCase()}:`)

  if (duplicates.length === 0) {
    console.log('✅ No duplicates found')
  } else {
    hasDuplicates = true

    duplicates.forEach(([value, count]) => {
      console.log(`❌ "${value}" appears ${count} times`)
    })
  }
})

console.log('\n--------------------------------')

if (hasDuplicates) {
  console.log('❌ Duplicate products need attention.')
  process.exitCode = 1
} else {
  console.log('✅ No duplicate product records detected!')
}
