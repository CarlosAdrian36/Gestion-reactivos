<template>
  <form class="space-y-5" @submit.prevent="onSubmit">
    <div>
      <h2 class="text-lg font-bold">Agregar hallazgo</h2>
      <p class="mt-1 text-sm text-base-content/60">
        Registra una nota u observación importante para el equipo.
      </p>
    </div>

    <div class="space-y-4">
      <label class="form-control w-full">
        <span class="label-text mb-2 font-semibold">Título</span>
        <input
          v-model="titulo"
          v-bind="tituloAttrs"
          type="text"
          maxlength="120"
          placeholder="Escribe un título para el hallazgo"
          class="input input-bordered w-full"
          :class="{ 'input-error': errors.titulo }"
        />
        <span v-if="errors.titulo" class="mt-1 text-xs text-error">{{ errors.titulo }}</span>
      </label>

      <label class="form-control w-full">
        <span class="label-text mb-2 font-semibold">Descripción</span>
        <textarea
          v-model="descripcion"
          v-bind="descripcionAttrs"
          rows="5"
          maxlength="1000"
          placeholder="Describe el hallazgo o la observación..."
          class="textarea textarea-bordered w-full resize-y"
          :class="{ 'textarea-error': errors.descripcion }"
        ></textarea>
        <span v-if="errors.descripcion" class="mt-1 text-xs text-error">
          {{ errors.descripcion }}
        </span>
      </label>
    </div>
  </form>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import z from 'zod'
import { useModalStore } from '@/common/modals/store/modal.store'

const props = defineProps<{
  onGuardar?: (datos: { titulo: string; descripcion: string }) => void
}>()

const modal = useModalStore()

const hallazgoSchema = z.object({
  titulo: z
    .string()
    .trim()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(120, 'Máximo 120 caracteres'),
  descripcion: z
    .string()
    .trim()
    .min(3, 'La descripción debe tener al menos 3 caracteres')
    .max(1000, 'Máximo 1000 caracteres'),
})

const { handleSubmit, errors, defineField } = useForm({
  validationSchema: toTypedSchema(hallazgoSchema),
  initialValues: {
    titulo: '',
    descripcion: '',
  },
})

const [titulo, tituloAttrs] = defineField('titulo')
const [descripcion, descripcionAttrs] = defineField('descripcion')

const onSubmit = handleSubmit((values) => {
  props.onGuardar?.({
    titulo: values.titulo,
    descripcion: values.descripcion,
  })
  modal.closeModal()
})

onMounted(() => {
  modal.setSubmitFN(onSubmit)
})

onUnmounted(() => {
  modal.setSubmitFN(null)
})
</script>
