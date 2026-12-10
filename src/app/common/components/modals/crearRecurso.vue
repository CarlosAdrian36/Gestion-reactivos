<template>
  <h3 class="text-lg font-bold">Nuevo recurso</h3>

  <div class="py-4 space-y-4">
    <div>
      <label class="label"><span class="label-text">Enlace (opcional)</span></label>
      <input
        v-model="urlTexto"
        type="url"
        class="input input-bordered w-full"
        placeholder="https://..."
        @input="detectarDesdeUrl"
      />
    </div>

    <div>
      <label class="label"><span class="label-text">O sube un archivo</span></label>
      <input type="file" class="file-input file-input-bordered w-full" @change="onFileChange" />
    </div>

    <!-- La categoría se muestra sola, no se elige -->
    <div v-if="archivo || urlTexto" class="flex items-center gap-2">
      <span class="text-sm text-base-content/60">Categoría detectada:</span>
      <span class="badge" :class="META_TIPO[tipo].badge">
        <i :class="META_TIPO[tipo].icono"></i>
        {{ META_TIPO[tipo].etiqueta }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { detectarTipoRecurso, esUrl, META_TIPO, obtenerExtension } from '@/utils/recursos'
import type { TipoRecurso } from '@/api/recursos/interface/recurso.interface'
const archivo = ref<File | null>(null)
const urlTexto = ref('')
const tipo = ref<TipoRecurso>('archivo')

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] ?? null
  archivo.value = file
  if (file) {
    tipo.value = detectarTipoRecurso(file) // ← AUTO
    urlTexto.value = '' // el archivo gana
  }
}

function detectarDesdeUrl() {
  if (!urlTexto.value.trim()) return
  if (esUrl(urlTexto.value)) {
    tipo.value = 'url' // ← AUTO
    archivo.value = null
  }
}
</script>
