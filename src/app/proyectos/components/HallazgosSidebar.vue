<script setup lang="ts">
import { ref } from 'vue'
import type { Hallazgo } from '@/api/proyectos/interfaces/proyecto.interface'

defineProps<{
  hallazgos: Hallazgo[]
}>()

const emit = defineEmits<{
  close: []
}>()

const hallazgosExpandidos = ref<Array<string | number>>([])

function alternarHallazgo(id: string | number): void {
  hallazgosExpandidos.value = hallazgosExpandidos.value.includes(id)
    ? hallazgosExpandidos.value.filter((idExpandido) => idExpandido !== id)
    : [...hallazgosExpandidos.value, id]
}

function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-MX', {
    month: 'short',
    day: 'numeric',
  })
}
</script>

<template>
  <section class="flex h-full min-h-96 flex-col border-l border-base-300 bg-base-100">
    <header class="flex items-center justify-between gap-3 border-b border-base-300 p-4">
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
    </header>

    <div v-if="hallazgos.length === 0" class="flex flex-1 items-center justify-center p-6">
      <p class="text-center text-sm text-base-content/60">No hay hallazgos para mostrar.</p>
    </div>

    <div v-else class="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
      <article
        v-for="hallazgo in hallazgos"
        :key="hallazgo.hallazgoId"
        class="overflow-hidden rounded-lg border border-base-300 bg-base-100"
      >
        <button
          type="button"
          class="flex w-full items-start gap-3 p-3 text-left transition-colors hover:bg-base-200/50"
          :aria-expanded="hallazgosExpandidos.includes(hallazgo.hallazgoId)"
          @click="alternarHallazgo(hallazgo.hallazgoId)"
        >
          <span
            class="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
          >
            <i class="fa-regular fa-note-sticky"></i>
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold text-base-content">
              {{ hallazgo.nombre }}
            </span>
            <span
              class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-base-content/60"
            >
              <span>{{ hallazgo.funcion.nombre }}</span>
              <span>{{ formatearFecha(hallazgo.fechaCreacion) }}</span>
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

        <div
          v-if="hallazgosExpandidos.includes(hallazgo.hallazgoId)"
          class="border-t border-base-300 bg-base-200/30 p-3"
        >
          <p class="whitespace-pre-line text-sm leading-relaxed text-base-content/80">
            {{ hallazgo.descripcion }}
          </p>
          <p class="mt-3 text-xs text-base-content/50">
            {{ hallazgo.propietario.nombre }} {{ hallazgo.propietario.apellidoPaterno }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>
