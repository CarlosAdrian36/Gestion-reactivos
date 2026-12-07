<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { toast } from 'vue-sonner'
import FroalaEditor from '@/components/FroalaEditor.vue'
import { TIPO_REACTIVO, useGuardarReactivo } from '@/api/bancos/composable/useGuardarReactivo'
import type { Reactivo } from '@/api/bancos/interfaces/reactivo.interface'
import type { Respuesta } from '@/api/bancos/interfaces/respuesta.interface'
import CampoNumeroEstructura from './CampoNumeroEstructura.vue'
import { useEstructuraProyecto } from '@/app/bancos/composable/useEstructuraProyecto'
import { preguntaConfig } from './froalaConfig'

const props = defineProps<{
  reactivo?: Reactivo
  respuestas?: Respuesta[]
}>()

const route = useRoute()
const bancoId = route.params.id as string
const { isGuardando, guardarTodo } = useGuardarReactivo(
  bancoId,
  TIPO_REACTIVO.verdaderoFalso,
  props.reactivo?.idReactivo,
)
const { esProyecto, etiquetaEstructura } = useEstructuraProyecto()
const numeroEstructura = ref(props.reactivo?.numeroEstructura ?? 1)

const pregunta = ref(props.reactivo?.descripcion ?? '')

function calcularCorrecta(respuestas?: Respuesta[]): boolean | null {
  if (!respuestas?.length) return null
  const correcta = respuestas.find((r) => r.esCorrecta)
  if (!correcta) return null
  return correcta.respuesta.trim().toLowerCase() === 'verdadero'
}

const respuestaCorrecta = ref<boolean | null>(calcularCorrecta(props.respuestas))

async function guardarTodoForm() {
  if (!pregunta.value.trim()) {
    toast.error('La afirmación no puede estar vacía')
    return
  }
  const idVerdadero = props.respuestas?.find(
    (r) => r.respuesta.trim().toLowerCase() === 'verdadero',
  )?.idRespuesta
  const idFalso = props.respuestas?.find(
    (r) => r.respuesta.trim().toLowerCase() === 'falso',
  )?.idRespuesta
  const sinRespuestasExistentes = !props.respuestas?.length
  const opciones =
    respuestaCorrecta.value === null && sinRespuestasExistentes
      ? []
      : [
          {
            idRespuesta: idVerdadero,
            texto: 'Verdadero',
            correcta: respuestaCorrecta.value === true,
          },
          { idRespuesta: idFalso, texto: 'Falso', correcta: respuestaCorrecta.value === false },
        ]

  await guardarTodo(
    pregunta.value,
    opciones,
    props.respuestas?.map((r) => r.idRespuesta) ?? [],
    numeroEstructura.value,
  )
}
</script>

<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-bold">Verdadero / Falso</h2>

    <div>
      <label class="label font-semibold">Afirmación</label>
      <FroalaEditor v-model="pregunta" :config="preguntaConfig" />
    </div>

    <CampoNumeroEstructura
      v-if="esProyecto"
      v-model:numero-estructura="numeroEstructura"
      :etiqueta="etiquetaEstructura"
    />

    <div>
      <label class="label font-semibold">Respuesta correcta</label>
      <div class="flex gap-4">
        <label
          class="flex items-center gap-2 px-6 py-3 rounded-xl border cursor-pointer transition-all"
          :class="
            respuestaCorrecta === true
              ? 'border-success bg-success/10 text-success'
              : 'border-base-300'
          "
        >
          <input
            type="radio"
            :checked="respuestaCorrecta === true"
            class="radio radio-success radio-sm"
            @change="respuestaCorrecta = true"
          />
          Verdadero
        </label>
        <label
          class="flex items-center gap-2 px-6 py-3 rounded-xl border cursor-pointer transition-all"
          :class="
            respuestaCorrecta === false ? 'border-error bg-error/10 text-error' : 'border-base-300'
          "
        >
          <input
            type="radio"
            :checked="respuestaCorrecta === false"
            class="radio radio-error radio-sm"
            @change="respuestaCorrecta = false"
          />
          Falso
        </label>
      </div>
    </div>

    <div class="flex gap-3 pt-4">
      <button
        class="btn btn-primary"
        :disabled="isGuardando || !pregunta.trim()"
        @click="guardarTodoForm"
      >
        <span v-if="isGuardando" class="loading loading-spinner"></span>
        {{ isGuardando ? 'Guardando...' : 'Guardar' }}
      </button>
    </div>
  </div>
</template>
