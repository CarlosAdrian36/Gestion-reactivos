<script setup lang="ts">
const numeroEstructura = defineModel<number>('numeroEstructura', { required: true })

defineProps<{
  etiqueta: string
}>()

function soloNumeros(event: Event) {
  const input = event.target as HTMLInputElement
  const valor = input.value.replace(/\D/g, '')
  input.value = valor
  numeroEstructura.value = valor === '' ? 0 : Number(valor)
}
</script>

<template>
  <div class="w-full max-w-xs">
    <label class="label font-semibold">{{ etiqueta }}</label>
    <input
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      :value="numeroEstructura === 0 ? '' : String(numeroEstructura)"
      placeholder="Ingresa un número"
      class="input input-bordered w-full"
      @input="soloNumeros"
    />
  </div>
</template>
