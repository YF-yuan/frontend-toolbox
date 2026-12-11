import { createRouter, createWebHashHistory } from 'vue-router'

// #region 页面路由
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/home/index.vue') },
    { path: '/library', name: 'library', component: () => import('@/views/library/index.vue') },
    { path: '/settings', name: 'settings', component: () => import('@/views/settings/index.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 }
})
// #endregion
