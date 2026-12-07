<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/auth/store/auth.store'

const authStore = useAuthStore()
const rutaInicio = computed(() =>
  authStore.esOrganizacionProyectos ? { name: 'proyectos' } : { name: 'misBancos' },
)
const etiquetaInicio = computed(() =>
  authStore.esOrganizacionProyectos ? 'Volver a proyectos' : 'Volver a mis bancos',
)
</script>

<template>
  <div class="flex min-h-full items-center justify-center px-4 py-10 sm:px-6">
    <section
      class="w-full max-w-xl rounded-2xl border border-base-300 bg-base-100 p-8 text-center shadow-sm sm:p-12"
    >
      <div
        class="mx-auto flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <i class="fa-regular fa-compass text-4xl"></i>
      </div>

      <p class="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-primary">Error 404</p>
      <h1 class="mt-2 text-2xl font-bold text-base-content sm:text-3xl">Página no encontrada</h1>
      <p class="mx-auto mt-3 max-w-md text-sm leading-6 text-base-content/60">
        La página que buscas no existe o no tienes permiso para acceder.
      </p>

      <RouterLink :to="rutaInicio" class="btn btn-primary mt-7 gap-2">
        <i class="fa-regular fa-arrow-left"></i>
        {{ etiquetaInicio }}
      </RouterLink>
    </section>
  </div>
</template>
