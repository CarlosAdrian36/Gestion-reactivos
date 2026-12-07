<script lang="ts" setup>
import { useSidebarStore } from '../store/ui/sidebarStore'
import { useAuthStore } from '@/auth/store/auth.store.ts'

import 'slot-text/style.css'
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import { SlotText } from 'slot-text/vue'

const sidebar = useSidebarStore()
const authStore = useAuthStore()
const copied = ref(false)

const copyToken = async () => {
  if (!authStore.token) return

  try {
    await navigator.clipboard.writeText(authStore.token)

    copied.value = true

    setTimeout(() => {
      copied.value = false
    }, 3000)
  } catch {
    toast.error('No se pudo copiar el token')
  }
}
const displayedToken = computed(() => {
  if (!authStore.token) return ''

  const maxLength = 35

  if (authStore.token.length <= maxLength) {
    return authStore.token
  }

  return authStore.token.slice(0, maxLength) + '...'
})
</script>

<template>
  <header
    class="navbar min-h-16 bg-base-100 border-b border-base-300 p-0 sticky top-0 z-50 backdrop-blur items-stretch"
  >
    <!-- BRAND (alineado al ancho del sidebar de navegación) -->
    <div
      class="shrink-0 flex items-center justify-center border-r border-primary/10 transition-all duration-300 cursor-pointer"
      :class="sidebar.isOpen ? 'w-64 px-4 gap-3' : 'w-16'"
      @click="sidebar.toggleSidebar()"
    >
      <div
        class="size-10 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center"
      >
        <img src="/src/assets/logos/nx-logo-N.png" alt="Logo" class="h-6 w-6" />
      </div>

      <div v-if="sidebar.isOpen" class="hidden sm:block min-w-0">
        <h1 class="text-lg font-bold leading-none truncate">Banco Reactivos</h1>

        <p class="text-xs text-base-content/60 truncate">Sistema de gestión</p>
      </div>
    </div>

    <!-- RESTO DEL TOP MENU -->
    <div class="flex flex-1 items-center gap-3 px-4 lg:px-6">
      <!-- MOBILE MENU -->
      <!-- <button class="btn btn-ghost btn-circle lg:hidden" @click="sidebar.toggleSidebar()">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h8m-8 6h16"
          />
        </svg>
      </button> -->

      <div class="flex flex-col py-1">
        <span class="mb-1 text-xs font-semibold uppercase tracking-wide text-base-content/60">
          Token
        </span>

        <button
          @click="copyToken"
          :title="authStore.token"
          class="btn btn-sm h-10 w-82 justify-between border border-base-300 bg-base-100"
        >
          <SlotText :text="copied ? '¡Copiado!' : displayedToken" class="font-mono text-xs" />
          <label class="swap swap-rotate" :class="{ 'swap-active': copied }">
            <i class="swap-off fa-regular fa-copy text-sm"></i>

            <i class="swap-on fa-regular fa-circle-check text-success text-sm"></i>
          </label>
        </button>
      </div>
    </div>

    <!-- <div class="navbar-end gap-2">
      <div class="dropdown dropdown-end">
        <button class="btn btn-ghost btn-circle avatar">
          <div class="w-9 rounded-full ring ring-primary/20 ring-offset-2 ring-offset-base-100">
            <img
              src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
              alt="profile"
            />
          </div>
        </button>

        <ul
          class="menu menu-sm dropdown-content bg-base-100 rounded-2xl z-50 mt-3 w-60 p-2 shadow-xl border border-base-300"
        >
          <li v-if="authStore.user" class="menu-header px-3 py-2">
            <span class="text-sm font-semibold truncate">
              {{ authStore.user.identidad.nombre }}
              {{ authStore.user.identidad.apellidoPaterno }}
            </span>
            <span class="text-xs text-base-content/60 truncate">
              &#64;{{ authStore.user.nombreUsuario }}
            </span>
          </li>
          <div class="divider my-1"></div>
          <li>
            <RouterLink :to="{ name: 'perfil' }" class="text-sm">
              <i class="fa-regular fa-user"></i>
              Perfil
            </RouterLink>
          </li>

          <div class="divider my-1"></div>

          <li>
            <button class="text-error" @click="cerrarSesion()">
              <i class="fa-solid fa-right-from-bracket"></i>
              <span class="text-sm"> Cerrar sesion</span>
            </button>
          </li>
        </ul>
      </div>
    </div> -->
  </header>
</template>
<style scoped>
.copied-msg {
  margin-left: 8px;
  color: green;
  font-size: 0.9rem;
}
</style>
