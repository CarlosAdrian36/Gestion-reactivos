import { apiClient } from '@/api/http'
import { isAxiosError } from 'axios'
import type { TipoEstructuraDTO } from '../interfaces/tipo-estructura.interface'

export const getTiposEstructuraAction = async (): Promise<TipoEstructuraDTO[]> => {
  try {
    const { data } = await apiClient.get<{ tiposEstructuras: TipoEstructuraDTO[] }>(
      '/tipoEstructura/tiposEstructuras',
    )
    return data.tiposEstructuras
  } catch (error) {
    if (isAxiosError(error)) {
      throw new Error(
        error.response?.data?.detail ?? `Error del servidor (${error.response?.status})`,
      )
    }
    throw new Error('Error al conectar con el servidor')
  }
}
