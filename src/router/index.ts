import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import Home from '@/views/index.vue';

const routes: RouteRecordRaw[] = [
  {
    name: 'default',
    path: '/',
    redirect: '/home',
    meta: {
      title: '首页',
    },
  },
  {
    name: 'home',
    path: '/home',
    component: Home,
    meta: {
      title: '首页',
    },
  },
  {
    name: '404',
    path: '/404',
    component: () => import('@/views/errors/404.vue'),
    meta: {
      title: '404 Not Found',
    },
  },
  {
    name: '403',
    path: '/403',
    component: () => import('@/views/errors/403.vue'),
    meta: {
      title: '403 Forbidden',
    },
  },
  {
    name: '500',
    path: '/500',
    component: () => import('@/views/errors/500.vue'),
    meta: {
      title: '500 Internal Server Error',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/errors/404.vue'),
    props: (route) => ({
      path: Array.isArray(route.params.pathMatch)
        ? '/' + route.params.pathMatch.join('/')
        : '/' + route.params.pathMatch,
    }),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
