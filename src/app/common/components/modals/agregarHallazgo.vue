<template>
  <form @submit.prevent="onSubmit">
    <div>
      <h3 class="text-lg font-bold">Agregar hallazgo</h3>
      <p class="mt-1 text-sm text-base-content/60">
        Registra una nota u observación importante para el equipo.
      </p>
    </div>

    <div class="py-4">
      <div class="w-full">
        <label class="relative block">
          <input
            v-model="titulo"
            v-bind="tituloAttrs"
            type="text"
            maxlength="120"
            placeholder=" "
            class="peer w-full h-12 px-3 leading-5 bg-base-100 border border-neutral-400 rounded-md shadow-sm transition focus:shadow-none focus:border-primary focus:ring-1 focus:ring-primary/40 focus:outline-none"
            :class="{ 'border-error focus:border-error focus:ring-error/40': errors.titulo }"
          />

          <span
            class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600 bg-base-100 px-1 leading-none transition-all pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-primary peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
            :class="{ 'text-error peer-focus:text-error': errors.titulo }"
          >
            Título del Hallazgo
          </span>
        </label>
        <p v-if="errors.titulo" class="text-error text-sm mt-1">
          {{ errors.titulo }}
        </p>
      </div>
    </div>

    <div class="pb-4">
      <div class="w-full">
        <label class="relative block">
          <textarea
            v-model="descripcion"
            v-bind="descripcionAttrs"
            rows="4"
            maxlength="1000"
            placeholder=" "
            class="peer w-full px-3 pt-7 pb-2 text-[15px] leading-5 bg-transparent border border-neutral-700 rounded-md resize-none transition focus:border-primary focus:ring-1 focus:ring-primary/40 focus:outline-none"
            :class="{ 'border-error focus:border-error focus:ring-error/40': errors.descripcion }"
          ></textarea>

          <span
            class="absolute left-3 top-2 text-neutral-600 bg-base-100 px-1 leading-none transition-all pointer-events-none peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs"
            :class="{ 'text-error peer-focus:text-error': errors.descripcion }"
          >
            Descripción del Hallazgo
          </span>
        </label>
        <p v-if="errors.descripcion" class="text-error text-sm mt-1">
          {{ errors.descripcion }}
        </p>
      </div>
    </div>

    <div class="divider"></div>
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

const validarAlEnviar = {
  validateOnBlur: false,
  validateOnChange: false,
  validateOnInput: false,
  validateOnModelUpdate: false,
}

const [titulo, tituloAttrs] = defineField('titulo', validarAlEnviar)
const [descripcion, descripcionAttrs] = defineField('descripcion', validarAlEnviar)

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
