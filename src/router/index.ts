import LayoutPrincipal from '@/app/layout/layoutPrincipal.vue'
import { bancoRoutes } from '@/app/routes'
import { loginRoute } from '@/auth/routes'
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/auth/store/auth.store'
import { AuthStatus } from '@/auth/interface/auth-status.enum'
import { useReactivoSeleccionadoStore } from '@/app/bancos/reactivos/useReactivoSeleccionado'
import { queryClient } from '@/api/queryClient'
import { getProyectoDetalleAction } from '@/api/proyectos/actions/get-proyecto-detalle.action'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    loginRoute,
    {
      path: '/',
      name: 'home',
      component: LayoutPrincipal,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'mis-bancos',
          name: 'misBancos',
          component: () => import('@/app/views/misbancos.vue'),
        },
        ...bancoRoutes,
        {
          path: 'proyectos',
          name: 'proyectos',
          component: () => import('@/app/views/gestionProyectos.vue'),
          meta: { requiereOrganizacionProyectos: true },
        },
        {
          path: 'compartidos',
          name: 'compartidos',
          component: () => import('@/app/views/compartidos.vue'),
        },
        {
          path: 'usuarios',
          name: 'usuarios',
          component: () => import('@/app/views/usuarios.vue'),
        },
        {
          path: 'recursos',
          name: 'recursos',
          component: () => import('@/app/views/recursos.vue'),
        },
        {
          path: 'perfil',
          name: 'perfil',
          component: () => import('@/app/views/perfil.vue'),
        },
      ],
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (from.meta?.sidebar === 'reactivos' && to.meta?.sidebar !== 'reactivos') {
    useReactivoSeleccionadoStore().clear()
  }

  if (to.meta?.requiresAuth) {
    const localToken = localStorage.getItem('token')
    if (!localToken) {
      authStore.clearSession()
      next({ name: 'login' })
      return
    }

    if (authStore.authStatus === AuthStatus.Checking) {
      await authStore.checkAuthStatus()
    }

    if (authStore.authStatus === AuthStatus.NotAuthenticated) {
      next({ name: 'login' })
      return
    }
  }

  if (to.meta.requiereElaboradorProyecto === true) {
    if (!authStore.user) {
      await authStore.loadUserProfile()
    }

    if (!authStore.user || !authStore.esDocente || !authStore.esOrganizacionProyectos) {
      next({ name: 'notFound' })
      return
    }

    const proyectoId = String(to.params.id ?? '')
    if (!proyectoId) {
      next({ name: 'notFound' })
      return
    }

    try {
      const proyecto = await queryClient.fetchQuery({
        queryKey: ['proyecto', proyectoId],
        queryFn: () => getProyectoDetalleAction(proyectoId),
        staleTime: 1000 * 60,
      })
      const esElaborador = proyecto.funciones.some(
        (funcion) => funcion.nombre.trim().toLocaleLowerCase('es-MX') === 'elaborador',
      )

      if (!esElaborador) {
        next({ name: 'notFound' })
        return
      }
    } catch {
      next({ name: 'notFound' })
      return
    }
  }

  if (to.meta.requiereOrganizacionProyectos === true) {
    if (!authStore.user) {
      await authStore.loadUserProfile()
    }

    if (!authStore.esOrganizacionProyectos) {
      next({ name: 'misBancos' })
      return
    }
  }

  if (to.path.startsWith('/auth')) {
    if (authStore.authStatus === AuthStatus.Checking) {
      await authStore.checkAuthStatus()
    }

    if (authStore.authStatus === AuthStatus.Authenticated) {
      next({ name: 'misBancos' })
      return
    }
  }

  next()
})

export default router
