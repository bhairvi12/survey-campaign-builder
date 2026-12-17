export const MAX_MEDIA_BYTES = 1024 * 1024
const KINDS = { 'image/png': 'image', 'image/jpeg': 'image', 'image/gif': 'gif' }

/** Validate and read an upload into a MediaAsset. Throws an Error with a user-facing message. */
export async function readMediaFile(file, { lottie = false } = {}) {
  const name = file.name
  if (file.size > MAX_MEDIA_BYTES)
    throw new Error('File is too large. The maximum size is 1 MB.')
  if (/\.json$/i.test(name) || file.type === 'application/json') {
    if (!lottie)
      throw new Error('Animations are not supported here. Use PNG, JPG, JPEG or GIF.')
    const text = await file.text()
    let json
    try {
      json = JSON.parse(text)
    } catch {
      throw new Error('This file is not valid JSON.')
    }
    if (!json || typeof json.fr !== 'number' || !Array.isArray(json.layers)) {
      throw new Error('This JSON is not a Lottie animation.')
    }
    return {
      kind: 'lottie',
      name,
      mimeType: 'application/json',
      size: file.size,
      src: text,
    }
  }
  const kind = KINDS[file.type]
  if (!kind || !/\.(png|jpe?g|gif)$/i.test(name)) {
    throw new Error(
      `Unsupported format. Use ${lottie ? 'PNG, JPG, JPEG, GIF or Lottie JSON' : 'PNG, JPG, JPEG or GIF'}.`,
    )
  }
  const src = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Could not read this file.'))
    reader.readAsDataURL(file)
  })
  return { kind, name, mimeType: file.type, size: file.size, src }
}
