<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { z } from 'zod'
import { toast } from 'vue-sonner'
import FroalaEditor from '@/components/FroalaEditor.vue'
import {
  TIPO_REACTIVO,
  useGuardarReactivo,
  type OpcionForm,
} from '@/api/bancos/composable/useGuardarReactivo'
import type { Reactivo } from '@/api/bancos/interfaces/reactivo.interface'
import type { Respuesta } from '@/api/bancos/interfaces/respuesta.interface'
import CampoNumeroEstructura from './CampoNumeroEstructura.vue'
import { useEstructuraProyecto } from '@/app/bancos/composable/useEstructuraProyecto'
import { opcionConfig, preguntaConfig } from './froalaConfig'

const props = defineProps<{
  reactivo?: Reactivo
  respuestas?: Respuesta[]
}>()

const route = useRoute()
const bancoId = route.params.id as string
const { isGuardando, guardarTodo } = useGuardarReactivo(
  bancoId,
  TIPO_REACTIVO.opcionMultiple,
  props.reactivo?.idReactivo,
)
const { esProyecto, etiquetaEstructura } = useEstructuraProyecto()
const numeroEstructura = ref(props.reactivo?.numeroEstructura ?? 1)

const pregunta = ref(props.reactivo?.descripcion ?? '')
const opciones = ref<OpcionForm[]>(
  props.respuestas && props.respuestas.length > 0
    ? props.respuestas.map((r) => ({
        idRespuesta: r.idRespuesta,
        texto: r.respuesta,
        correcta: r.esCorrecta,
      }))
    : [{ texto: '', correcta: false }],
)

const opcionesSchema = z.array(
  z.object({
    texto: z.string().trim().min(1, 'La respuesta debe tener al menos 1 carácter'),
    correcta: z.boolean(),
  }),
)

const erroresOpciones = ref<string[]>([])

function agregarOpcion() {
  if (opciones.value.length < 26) {
    opciones.value.push({ texto: '', correcta: false })
  }
}

function quitarOpcion(index: number) {
  if (opciones.value.length > 1) {
    opciones.value.splice(index, 1)
    erroresOpciones.value.splice(index, 1)
  }
}

function seleccionarCorrecta(index: number) {
  const opcion = opciones.value[index]
  if (!opcion) return
  if (opcion.correcta) {
    opcion.correcta = false
    return
  }
  opciones.value.forEach((o, i) => (o.correcta = i === index))
}

async function guardar() {
  if (!pregunta.value.trim()) {
    toast.error('La pregunta no puede estar vacía')
    return
  }

  const opcionesConTexto = opciones.value
    .map((opcion, index) => ({ opcion, index }))
    .filter(({ opcion }) => opcion.texto.trim().length > 0)
  const result = opcionesSchema.safeParse(opcionesConTexto.map(({ opcion }) => opcion))

  if (!result.success) {
    const errores = opciones.value.map(() => '')
    for (const issue of result.error.issues) {
      const indiceFiltrado = issue.path[0]
      if (typeof indiceFiltrado !== 'number') continue
      const indiceOriginal = opcionesConTexto[indiceFiltrado]?.index
      if (indiceOriginal !== undefined) errores[indiceOriginal] = issue.message
    }
    erroresOpciones.value = errores
    toast.error('Cada respuesta debe tener al menos 1 carácter')
    return
  }
  erroresOpciones.value = []
  await guardarTodo(
    pregunta.value,
    result.data.map((o, i) => ({
      idRespuesta: opcionesConTexto[i]?.opcion.idRespuesta,
      texto: o.texto,
      correcta: o.correcta,
    })),
    props.respuestas?.map((r) => r.idRespuesta) ?? [],
    numeroEstructura.value,
  )
}
</script>

<template>
  <div class="space-y-2">
    <h2 class="text-2xl font-bold">Opción Múltiple</h2>

    <div>
      <label class="label font-semibold">Pregunta</label>
      <FroalaEditor v-model="pregunta" :config="preguntaConfig" />
    </div>

    <CampoNumeroEstructura
      v-if="esProyecto"
      v-model:numero-estructura="numeroEstructura"
      :etiqueta="etiquetaEstructura"
    />

    <div>
      <div class="flex items-center justify-between mb-2">
        <label class="label font-semibold">Respuestas</label>
        <button
          v-if="opciones.length < 26"
          class="btn btn-ghost btn-xs gap-1"
          @click="agregarOpcion"
        >
          <i class="fa-regular fa-plus"></i>
          Agregar opción
        </button>
      </div>
      <p class="mb-3 text-xs text-base-content/60">
        Las respuestas son opcionales; puedes agregarlas después.
      </p>

      <div v-for="(opcion, index) in opciones" :key="index" class="flex items-center gap-3 mb-2">
        <label
          class="btn btn-xs gap-1 cursor-pointer select-none transition-colors shrink-0 min-w-20 justify-center"
          :class="
            opcion.correcta
              ? 'btn-success text-success-content border-success'
              : 'btn-outline border-base-300'
          "
        >
          <input
            type="checkbox"
            class="hidden"
            :checked="opcion.correcta"
            @change="seleccionarCorrecta(index)"
          />
          <i
            class="fa-regular"
            :class="opcion.correcta ? 'fa-circle-check' : 'fa-circle'"
            aria-hidden="true"
          ></i>
          Correcta
        </label>

        <div class="flex-1 min-w-0">
          <FroalaEditor
            v-model="opcion.texto"
            :config="{
              ...opcionConfig,
              placeholderText: `Opción ${String.fromCharCode(65 + index)}`,
            }"
          />
          <p v-if="erroresOpciones[index]" class="text-error text-xs mt-1">
            {{ erroresOpciones[index] }}
          </p>
        </div>
        <button
          class="btn btn-ghost btn-xs text-error shrink-0"
          :class="opciones.length > 1 ? '' : 'invisible'"
          @click="quitarOpcion(index)"
        >
          <i class="fa-regular fa-trash"></i>
        </button>
      </div>
    </div>

    <div class="flex gap-3 pt-4">
      <button class="btn btn-primary" :disabled="isGuardando || !pregunta.trim()" @click="guardar">
        <span v-if="isGuardando" class="loading loading-spinner"></span>
        {{ isGuardando ? 'Guardando...' : 'Guardar' }}
      </button>
    </div>
  </div>
</template>
<style scoped></style>
