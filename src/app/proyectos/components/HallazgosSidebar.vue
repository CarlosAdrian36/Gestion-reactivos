<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Hallazgo } from '@/api/proyectos/interfaces/proyecto.interface'

const props = defineProps<{
  hallazgos: Hallazgo[]
}>()

const emit = defineEmits<{
  close: []
  agregarHallazgo: []
}>()

const hallazgosExpandidos = ref<Array<string | number>>([])
const hallazgosRevisados = ref<Array<string | number>>([])
const hallazgosOrdenados = computed(() => {
  const revisados = new Set(hallazgosRevisados.value)
  const pendientes = props.hallazgos.filter((hallazgo) => !revisados.has(hallazgo.hallazgoId))
  const completados = props.hallazgos.filter((hallazgo) => revisados.has(hallazgo.hallazgoId))

  return [...pendientes, ...completados]
})

function alternarHallazgo(id: string | number): void {
  hallazgosExpandidos.value = hallazgosExpandidos.value.includes(id)
    ? hallazgosExpandidos.value.filter((idExpandido) => idExpandido !== id)
    : [...hallazgosExpandidos.value, id]
}

function alternarRevisado(id: string | number): void {
  hallazgosRevisados.value = hallazgosRevisados.value.includes(id)
    ? hallazgosRevisados.value.filter((idRevisado) => idRevisado !== id)
    : [...hallazgosRevisados.value, id]
}

function formatearFechaRelativa(fecha: string): string {
  const date = new Date(fecha)
  const diff = Date.now() - date.getTime()
  const hours = Math.floor(diff / 3600000)

  if (hours < 1) return 'Hace un momento'
  if (hours < 24) return `Hace ${hours}h`

  const days = Math.floor(hours / 24)
  if (days < 30) return `Hace ${days}d`

  return date.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function formatearFechaCompleta(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
</script>

<template>
  <section class="flex h-full min-h-96 flex-col border-l border-base-300 bg-base-100">
    <header class="space-y-3 border-b border-base-300 p-4">
      <div class="flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="truncate text-sm font-bold text-base-content">Hallazgos del Reactivo</h2>
          <p class="mt-1 text-xs text-base-content/60">Datos de muestra</p>
        </div>
        <button
          type="button"
          class="btn btn-ghost btn-sm btn-square shrink-0"
          aria-label="Cerrar panel de hallazgos"
          @click="emit('close')"
        >
          <i class="fa-regular fa-xmark"></i>
        </button>
      </div>

      <button
        type="button"
        class="btn btn-primary btn-sm w-full gap-2"
        @click="emit('agregarHallazgo')"
      >
        <i class="fa-regular fa-plus"></i>
        Agregar hallazgo
      </button>
    </header>

    <div v-if="hallazgos.length === 0" class="flex flex-1 items-center justify-center p-6">
      <p class="text-center text-sm text-base-content/60">No hay hallazgos para mostrar.</p>
    </div>

    <div v-else class="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
      <article
        v-for="hallazgo in hallazgosOrdenados"
        :key="hallazgo.hallazgoId"
        class="overflow-hidden rounded-lg border border-base-300 bg-base-100"
      >
        <div class="flex items-start gap-2 p-3">
          <button
            type="button"
            class="flex min-w-0 flex-1 items-start gap-3 text-left"
            :aria-expanded="hallazgosExpandidos.includes(hallazgo.hallazgoId)"
            @click="alternarHallazgo(hallazgo.hallazgoId)"
          >
            <span
              class="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
            >
              <i class="fa-regular fa-note-sticky"></i>
            </span>
            <span class="min-w-0 flex-1">
              <span
                class="block text-sm font-semibold"
                :class="
                  hallazgosRevisados.includes(hallazgo.hallazgoId)
                    ? 'text-base-content/50 line-through'
                    : 'text-base-content'
                "
              >
                {{ hallazgo.nombre }}
              </span>
              <span
                class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-base-content/60"
              >
                <span>{{ hallazgo.funcion.nombre }}</span>
                <span>{{ formatearFechaRelativa(hallazgo.fechaCreacion) }}</span>
              </span>
            </span>
            <i
              class="fa-regular mt-1 shrink-0 text-xs text-base-content/50"
              :class="
                hallazgosExpandidos.includes(hallazgo.hallazgoId)
                  ? 'fa-chevron-up'
                  : 'fa-chevron-down'
              "
              aria-hidden="true"
            ></i>
          </button>
          <button
            type="button"
            class="btn btn-xs mt-1 shrink-0 gap-1"
            :class="
              hallazgosRevisados.includes(hallazgo.hallazgoId) ? 'btn-success' : 'btn-outline'
            "
            :aria-pressed="hallazgosRevisados.includes(hallazgo.hallazgoId)"
            :aria-label="
              hallazgosRevisados.includes(hallazgo.hallazgoId)
                ? 'Marcar como pendiente'
                : 'Marcar como revisado'
            "
            @click="alternarRevisado(hallazgo.hallazgoId)"
          >
            <i
              class="fa-regular"
              :class="
                hallazgosRevisados.includes(hallazgo.hallazgoId) ? 'fa-circle-check' : 'fa-circle'
              "
              aria-hidden="true"
            ></i>
            Atendido
          </button>
        </div>

        <div
          v-if="hallazgosExpandidos.includes(hallazgo.hallazgoId)"
          class="border-t border-base-300 bg-base-200/30 p-3"
        >
          <p class="whitespace-pre-line text-sm leading-relaxed text-base-content/80">
            {{ hallazgo.descripcion }}
          </p>
          <p class="mt-3 text-xs text-base-content/50">
            Creado por: {{ hallazgo.creadoPor.nombre }} {{ hallazgo.creadoPor.apellidoPaterno }} ·
            {{ formatearFechaCompleta(hallazgo.fechaCreacion) }}
          </p>
          <p class="mt-1 text-xs text-base-content/50">
            Modificado por: {{ hallazgo.modificadoPor.nombre }}
            {{ hallazgo.modificadoPor.apellidoPaterno }} ·
            {{ formatearFechaCompleta(hallazgo.fechaModificacion) }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
