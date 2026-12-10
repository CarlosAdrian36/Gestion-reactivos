import type { TipoRecurso } from '@/api/recursos/interface/recurso.interface'

const EXT_IMAGEN = new Set([
  'png',
  'jpg',
  'jpeg',
  'gif',
  'webp',
  'bmp',
  'tiff',
  'svg',
  'ico',
  'avif',
])

const EXT_CODIGO = new Set([
  'js',
  'jsx',
  'ts',
  'tsx',
  'vue',
  'py',
  'java',
  'c',
  'cpp',
  'h',
  'hpp',
  'cs',
  'php',
  'rb',
  'go',
  'rs',
  'kt',
  'swift',
  'sql',
  'json',
  'xml',
  'yaml',
  'yml',
  'html',
  'htm',
  'css',
  'scss',
  'sass',
  'less',
  'sh',
  'bash',
  'ps1',
  'ino',
])

const MIME_CODIGO = new Set([
  'text/html',
  'text/css',
  'text/javascript',
  'text/xml',
  'application/json',
  'application/xml',
  'application/javascript',
  'application/x-httpd-php',
  'application/x-sh',
])

export function obtenerExtension(nombre: string): string {
  const limpio = nombre.trim().toLowerCase()
  const punto = limpio.lastIndexOf('.')
  return punto > 0 ? limpio.slice(punto + 1) : ''
}

export function esUrl(texto: string): boolean {
  try {
    const url = new URL(texto.trim())
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function detectarTipoRecurso(file: File): TipoRecurso {
  const extension = obtenerExtension(file.name)
  const mime = file.type || ''

  if (mime.startsWith('image/')) return 'imagen'
  if (EXT_IMAGEN.has(extension)) return 'imagen'
  if (EXT_CODIGO.has(extension)) return 'codigo'
  if (MIME_CODIGO.has(mime)) return 'codigo'

  return 'archivo'
}

export function tipoDesdeTexto(texto: string): TipoRecurso {
  return esUrl(texto) ? 'url' : 'archivo'
}

export const META_TIPO: Record<TipoRecurso, { etiqueta: string; icono: string; badge: string }> = {
  url: { etiqueta: 'URL', icono: 'fa-regular fa-link', badge: 'badge-soft badge-info' },
  archivo: {
    etiqueta: 'Archivo',
    icono: 'fa-regular fa-file-lines',
    badge: 'badge-soft badge-primary',
  },
  codigo: { etiqueta: 'Código', icono: 'fa-regular fa-code', badge: 'badge-soft badge-warning' },
  imagen: { etiqueta: 'Imagen', icono: 'fa-regular fa-image', badge: 'badge-soft badge-success' },
}
