import type { Propietario } from '@/api/bancos/interfaces/banco.interface'

export type TipoRecurso = 'url' | 'archivo' | 'codigo' | 'imagen'

export interface Recurso {
  nombre: string
  nombrefisico: string
  extension: string
  peso: number
  creadoPor: Propietario
}

/** Respuesta del GET /recursos */
export interface RecursosResponse {
  recursos: Recurso[]
}
