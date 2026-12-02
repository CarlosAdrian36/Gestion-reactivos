import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProyectoDetalle } from '@/api/proyectos/composable/useProyectoDetalle'

export function useEstructuraProyecto() {
  const route = useRoute()
  const esProyecto = computed(() => route.meta.contexto === 'proyectos')
  const bancoId = computed(() => String(route.params.id ?? ''))

  const { data: proyecto } = useProyectoDetalle(bancoId, esProyecto)

  const etiquetaEstructura = computed(
    () => proyecto.value?.tipoEstructura?.nombre ?? 'Número de estructura',
  )

  return { esProyecto, etiquetaEstructura }
}
