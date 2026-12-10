import type { Recurso } from '@/api/recursos/interface/recurso.interface'
import { recursosMock } from '@/api/recursos/mock/recursos.mock'

export const getRecursosMockAction = async (): Promise<Recurso[]> => {
  await new Promise((r) => setTimeout(r, 1200))
  return recursosMock
}
