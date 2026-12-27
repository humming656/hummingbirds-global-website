import { cpSync, existsSync, mkdirSync } from 'node:fs'

const nestedSource = 'images/public/images'
const publicImages = 'public/images'

if (existsSync(nestedSource)) {
  mkdirSync(publicImages, { recursive: true })
  cpSync(nestedSource, publicImages, { recursive: true })
  console.log('Synced uploaded business images into public/images.')
} else if (!existsSync(publicImages)) {
  throw new Error('Business images are missing. Expected images/public/images or public/images.')
}
