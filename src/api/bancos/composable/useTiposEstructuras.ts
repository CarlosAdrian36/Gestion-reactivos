import { useQuery } from '@tanstack/vue-query'
import { getTiposEstructuraAction } from '../actions/get-tipos-estructura.action'

export function useTiposEstructuras() {
  return useQuery({
    queryKey: ['tiposEstructuras'],
    queryFn: getTiposEstructuraAction,
    staleTime: 1000 * 60 * 5,
  })
}
