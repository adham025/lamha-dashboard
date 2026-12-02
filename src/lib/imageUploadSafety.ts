/** Client-side guard before staff uploads edited JPEGs to storage. */

const MAX_RESULT_BYTES = 15 * 1024 * 1024

function sniffImage(head: Uint8Array): 'jpeg' | 'png' | 'webp' | null {
  if (head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return 'jpeg'
  if (
    head.length >= 8 &&
    head[0] === 0x89 &&
    head[1] === 0x50 &&
    head[2] === 0x4e &&
    head[3] === 0x47
  ) {
    return 'png'
  }
  if (head.length >= 12) {
    const riff = new TextDecoder().decode(head.subarray(0, 4))
    const webp = new TextDecoder().decode(head.subarray(8, 12))
    if (riff === 'RIFF' && webp === 'WEBP') return 'webp'
  }
  return null
}

export async function assertSafeStaffImage(file: File) {
  if (file.size > MAX_RESULT_BYTES) throw new Error('File is too large (max 15 MB).')
  const allowed = new Set(['image/jpeg', 'image/png', 'image/webp'])
  if (file.type && !allowed.has(file.type)) {
    throw new Error('Only JPEG, PNG, or WebP images are allowed.')
  }
  const head = new Uint8Array(await file.slice(0, 512).arrayBuffer())
  if (!sniffImage(head)) throw new Error('This file is not a valid image.')
}