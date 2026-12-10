import { apiClient } from '@/api/http'
import type { Recurso, RecursosResponse } from '@/api/recursos/interface/recurso.interface'

export const getRecursosAction = async (): Promise<Recurso[]> => {
  try {
    const { data } = await apiClient.get<RecursosResponse>('/recursos')
    return data.recursos
  } catch {
    throw new Error('Error al obtener los recursos')
  }
}
