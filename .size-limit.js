import { globSync, readFileSync } from 'node:fs'

const THREE_MARK = 'THREE.'

const scripts = globSync('.next/static/**/*.js').map((file) =>
  file.replaceAll('\\', '/'),
)
const threeScripts = scripts.filter((file) =>
  readFileSync(file, 'utf8').includes(THREE_MARK),
)

if (threeScripts.length === 0) {
  throw new Error('No chunk with three: build first, or change THREE_MARK')
}

const asIs = { gzip: false, brotli: false }

const checks = [
  {
    name: 'JavaScript',
    path: scripts.filter((file) => !threeScripts.includes(file)),
    gzip: true,
    limit: '275 kB',
  },
  { name: 'CSS', path: '.next/static/**/*.css', gzip: true, limit: '13 kB' },
  { name: 'Fonts', path: '.next/static/**/*.woff2', ...asIs, limit: '158 kB' },
  {
    name: 'Pictures',
    path: ['public/**/*.{avif,gif,jpg,png,svg,webp}', '!public/mascot/*.webp'],
    ...asIs,
    limit: '550 kB',
  },
  { name: 'Videos', path: 'public/**/*.mp4', ...asIs, limit: '430 kB' },
  { name: 'CV', path: 'public/*.pdf', ...asIs, limit: '160 kB' },
  {
    name: '3D: three and the mascot, on demand',
    path: threeScripts,
    gzip: true,
    limit: '162 kB',
  },
  {
    name: '3D: model, on demand',
    path: 'public/mascot/model.bin',
    ...asIs,
    limit: '185 kB',
  },
  {
    name: '3D: picture of the mascot',
    path: 'public/mascot/mascot.webp',
    ...asIs,
    limit: '33 kB',
  },
]

export default checks
