
import fs from 'node:fs'

const products = JSON.parse(
  fs.readFileSync('src/data/products.json', 'utf8')
)

const urlOwners = new Map()
const issues = []

// Collect and validate image URLs
for (const product of products) {
  if (!Array.isArray(product.images) || product.images.length === 0) {
    issues.push(`${product.id}: Missing images`)
    continue
  }

  for (const image of product.images) {
    const rawUrl = image?.url?.trim()

    if (!rawUrl) {
      issues.push(`${product.id}: Missing image URL`)
      continue
    }

    try {
      const parsedUrl = new URL(rawUrl)

      if (!['https:', 'http:'].includes(parsedUrl.protocol)) {
        issues.push(`${product.id}: Invalid URL protocol`)
        continue
      }
    } catch {
      issues.push(`${product.id}: Invalid image URL`)
      continue
    }

    if (!urlOwners.has(rawUrl)) {
      urlOwners.set(rawUrl, [])
    }

    urlOwners.get(rawUrl).push(product.id)
  }
}

// Check unique image URLs
const uniqueUrls = [...urlOwners.entries()]
const results = []

async function checkImage(url, productIds) {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    })

    const contentType = response.headers.get('content-type') || ''

    return {
      url,
      productIds,
      status: response.status,
      contentType,
      valid: response.ok && contentType.toLowerCase().startsWith('image/'),
    }
  } catch (error) {
    return {
      url,
      productIds,
      status: 'NETWORK_ERROR',
      contentType: error.message,
      valid: false,
    }
  }
}

// Limit concurrent requests
const batchSize = 5

for (let i = 0; i < uniqueUrls.length; i += batchSize) {
  const batch = uniqueUrls.slice(i, i + batchSize)

  const checked = await Promise.all(
    batch.map(([url, ids]) => checkImage(url, ids))
  )

  results.push(...checked)
}

// Calculate results
const brokenImages = results.filter((item) => !item.valid)

const repeatedUrls = uniqueUrls.filter(
  ([, productIds]) => productIds.length > 1
)

console.log('\nKRAYANA IMAGE URL AUDIT')
console.log('------------------------')

console.log('Total products:', products.length)
console.log('Total unique image URLs:', uniqueUrls.length)
console.log('Accessible image URLs:', results.length - brokenImages.length)
console.log('Broken or unverified URLs:', brokenImages.length)
console.log('Repeated image URLs:', repeatedUrls.length)
console.log('Missing or malformed URLs:', issues.length)

if (brokenImages.length > 0) {
  console.log('\nBroken or unverified images:')

  brokenImages.forEach((item) => {
    console.log(
      item.productIds.join(', '),
      '| Status:',
      item.status,
      '|',
      item.url
    )
  })
}

if (repeatedUrls.length > 0) {
  console.log('\nRepeated image URL references:')

  repeatedUrls.forEach(([url, ids]) => {
    console.log(ids.join(', '), '|', url)
  })
}

if (issues.length > 0) {
  console.log('\nURL format issues:')
  issues.forEach((issue) => console.log(issue))
}

console.log('\n------------------------')

if (brokenImages.length === 0 && issues.length === 0) {
  console.log('✅ All image URL availability checks passed!')
} else {
  console.log('⚠️ Some image URLs need further inspection.')
}
