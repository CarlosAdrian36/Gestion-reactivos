<script lang="ts" setup>
import { getRecursosAction } from '@/api/recursos/actions/get-recursos.actions'
import { getRecursosMockAction } from '@/api/recursos/actions/get-recursos.mock'
import { useQuery } from '@tanstack/vue-query'
import type { DataTableColumns } from '../common/components/table/features'
import type { Recurso } from '@/api/recursos/interface/recurso.interface'
import CrearRecurso from '@/app/common/components/modals/crearRecurso.vue'
import DataTable from '@/app/common/components/table/DataTable.vue'
import { useModalStore } from '@/common/modals/store/modal.store'

// 1) datos
const { data: recursos, isLoading } = useQuery({
  queryKey: ['recursos'],
  queryFn: getRecursosMockAction,
  staleTime: 1000 * 60,
})

// 2) columnas
const columnas: DataTableColumns<Recurso> = [
  {
    id: 'archivo', // 1. icono
    header: '',
    enableSorting: false,
    meta: { thClass: 'w-16', tdClass: 'w-16 text-center align-middle' },
  },
  {
    accessorKey: 'nombre', // 2. nombre + archivo físico
    header: 'Nombre',
    meta: { thClass: 'min-w-[18rem]', tdClass: 'px-4 py-3 align-middle' },
  },
  {
    accessorKey: 'extension', // 3. badge de extensión
    header: 'Extensión',
    meta: { thClass: 'w-28 text-center', tdClass: 'px-4 py-3 text-center align-middle' },
  },
  {
    accessorKey: 'peso', // 4. tamaño formateado
    header: 'Tamaño',
    sortFn: 'alphanumeric',
    meta: { thClass: 'w-28 text-center', tdClass: 'px-4 py-3 text-center align-middle' },
  },
  {
    id: 'creadoPor', // 5. nombre del propietario
    accessorFn: (r) => `${r.creadoPor.nombre} ${r.creadoPor.apellidoPaterno}`,
    header: 'Creado por',
    meta: { thClass: 'w-48 text-center', tdClass: 'px-4 py-3 text-center align-middle' },
  },
  {
    id: 'acciones', // 6. botones
    header: 'Acciones',
    meta: { thClass: 'w-32 text-center', tdClass: 'px-4 py-3 text-center align-middle' },
  },
]

function formatearPeso(bytes: number): string {
  if (!bytes) return '0 B'
  const unidades = ['B', 'KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), unidades.length - 1)
  return `${(bytes / 1024 ** i).toFixed(i === 0 ? 0 : 1)} ${unidades[i] ?? 'B'}`
}

function iconoExtension(ext: string): string {
  switch (ext.toLowerCase()) {
    case 'pdf':
      return 'fa-regular fa-file-pdf'
    case 'doc':
    case 'docx':
      return 'fa-regular fa-file-word'
    case 'xls':
    case 'xlsx':
      return 'fa-regular fa-file-excel'
    case 'png':
    case 'jpg':
    case 'jpeg':
      return 'fa-regular fa-file-image'
    default:
      return 'fa-regular fa-file'
  }
}
// 3) acciones
const modal = useModalStore()
function abrirModalAgregarRecurso() {
  modal.openModal(CrearRecurso, {}, [
    { label: 'Cerrar', variant: 'outline' },
    { label: 'Guardar', variant: 'primary', type: 'submit' },
  ])
}
</script>

<template>
  <div class="max-w-8xl mx-auto p-8">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
      <div>
        <h1 class="text-2xl font-bold">Recursos</h1>
        <p class="text-sm text-base-content/70">
          Administra bancos de reactivos con flujos de trabajo
        </p>
      </div>

      <div class="flex items-center gap-2">
        <button class="btn btn-primary" @click="abrirModalAgregarRecurso">
          <i class="fa-regular fa-plus"></i>
          Agregar recurso
        </button>
        <input type="file" class="file-input" />
      </div>
    </div>
    <div class="max-w-8xl mx-auto p-8">
      <DataTable
        :data="recursos"
        :columns="columnas"
        :is-loading="isLoading"
        placeholder="Buscar recurso..."
        container-class="rounded-2xl border border-slate-200/80 bg-base-100 shadow-sm overflow-visible"
        table-class="table table-fixed w-full min-w-[980px] block overflow-x-auto whitespace-nowrap"
        row-class="group border-b border-slate-100 transition-colors hover:bg-slate-50/80"
      >
        <template #cell-archivo="{ row }">
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center mx-auto bg-blue-50 border border-blue-100 text-primary"
          >
            <i :class="iconoExtension(row.extension)"></i>
          </div>
        </template>

        <template #cell-nombre="{ row }">
          <div class="min-w-0">
            <p class="truncate font-bold text-[15px]" :title="row.nombre">{{ row.nombre }}</p>
            <p class="text-xs text-base-content/60 truncate mt-1">{{ row.nombrefisico }}</p>
          </div>
        </template>

        <template #cell-extension="{ row }">
          <span class="badge badge-soft badge-primary uppercase">{{ row.extension }}</span>
        </template>

        <template #cell-peso="{ row }">
          <span class="font-mono text-sm">{{ formatearPeso(row.peso) }}</span>
        </template>

        <template #cell-creadoPor="{ row }">
          <span class="text-sm"
            >{{ row.creadoPor.nombre }} {{ row.creadoPor.apellidoPaterno }}</span
          >
        </template>

        <template #cell-acciones>
          <div class="flex items-center justify-end gap-1" @click.stop>
            <button class="btn btn-ghost btn-sm btn-circle" title="Descargar">
              <i class="fa-regular fa-download"></i>
            </button>
            <button
              class="btn btn-ghost btn-sm btn-circle text-error/70 hover:text-error"
              title="Eliminar"
            >
              <i class="fa-regular fa-trash"></i>
            </button>
          </div>
        </template>

        <template #empty>
          <div class="flex flex-col items-center py-16">
            <div class="w-20 h-20 rounded-full bg-base-200 flex items-center justify-center mb-4">
              <i class="fa-regular fa-book-bookmark text-4xl text-base-content/40"></i>
            </div>
            <h2 class="text-lg font-bold">No hay recursos</h2>
            <p class="text-sm text-base-content/60 mt-1">Crea un recurso para visualizarlo aquí</p>
          </div>
        </template>
      </DataTable>
    </div>
  </div>
</template>
