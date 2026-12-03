import {createRouter, createWebHistory} from 'vue-router'
import {catalog} from '@/catalog'

const modules = import.meta.glob('../pages/*.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'home', component: () => import('@/components/Overview.vue')},
    ...catalog.map(({id, path}) => ({path, name: id, component: modules[`../pages/${id}.vue`]}))
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash === '#experiments') return {el: to.hash}
    if (to.fullPath !== from.fullPath) return {top: 0}
  }
})

router.afterEach(to => {
  const demo = catalog.find(item => item.id === to.name)
  document.title = demo ? `${demo.title} · Code Store` : 'Code Store · 前端实验室'
})

export default router
