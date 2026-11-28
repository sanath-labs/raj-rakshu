/** Turns "/assets/..." from weddingData.ts into the correct web address. */
export const resolveAsset = (path: string): string => {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  return `${base}/${path.replace(/^\//, '')}`
}
