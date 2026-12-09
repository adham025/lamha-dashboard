import fs from 'fs'
import path from 'path'

const EM = '\u2014'
const root = path.resolve('d:/Ideas/lamha-dashboard')

function walk(dir, acc = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name)
    if (f.isDirectory()) {
      if (['node_modules', 'dist', '.git'].includes(f.name)) continue
      walk(p, acc)
    } else if (/\.(md|example|txt|mjs)$/.test(f.name) && f.name !== 'strip-emdash-docs.mjs') {
      acc.push(p)
    }
  }
  return acc
}

for (const file of walk(root)) {
  let c = fs.readFileSync(file, 'utf8')
  if (!c.includes(EM)) continue
  c = c.replace(/ — /g, ': ')
  c = c.replace(/—/g, '-')
  fs.writeFileSync(file, c)
  console.log('updated', path.relative(root, file))
}