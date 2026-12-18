import { apiClient } from '@/api/http'
import type { Hallazgo } from '../interfaces/proyecto.interface'

export const getHallazgosProyectoAction = async (idProyecto: string): Promise<Hallazgo[]> => {
  try {
    const { data } = await apiClient.get<Hallazgo[]>(`/proyectos/${idProyecto}/hallazgos`)
    return data
  } catch (error) {
    console.error('Error fetching hallazgos for proyecto:', error)
    throw error
  }
}
