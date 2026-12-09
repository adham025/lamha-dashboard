import fs from 'fs'
import path from 'path'

function walk(dir, acc = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name)
    if (f.isDirectory() && f.name !== 'node_modules') walk(p, acc)
    else if (/\.(tsx|ts)$/.test(f.name)) acc.push(p)
  }
  return acc
}

const root = new URL('../src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
for (const file of walk(root)) {
  let c = fs.readFileSync(file, 'utf8')
  const orig = c
  c = c.replace(/loading \? '-'/g, "loading ? '…'")
  c = c.replace(/\?\? '-'/g, "?? 'N/A'")
  c = c.replace(/\|\| '-'/g, "|| 'N/A'")
  c = c.replace(/\(h == null \? '-'/g, "(h == null ? 'N/A'")
  c = c.replace(/: /g, ': ')
  c = c.replace(/-/g, ', ')
  if (c !== orig) {
    fs.writeFileSync(file, c)
    console.log('updated', file)
  }
}

const css = path.join(root, 'index.css')
let cssText = fs.readFileSync(css, 'utf8')
cssText = cssText.replace(/-/g, '-')
fs.writeFileSync(css, cssText)