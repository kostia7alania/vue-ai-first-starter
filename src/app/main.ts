import '@/shared/styles';
import './style.css';
import ui from '@nuxt/ui/vue-plugin';
import { createApp } from 'vue';
import {
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';
import { landingPage } from '@/pages/landing';
import { homePage } from '@/pages/home';
import { aboutPage } from '@/pages/about';
import { env } from '@/shared/config';
import App from './app-shell.vue';

const router = createRouter({
  history:
    import.meta.env.VITE_HASH_ROUTER === '1'
      ? createWebHashHistory(import.meta.env.BASE_URL)
      : createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return { ...savedPosition, behavior: 'instant' };
    if (to.hash)
      return {
        el: to.hash,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      };
    if (to.path !== from.path) return { top: 0, left: 0, behavior: 'instant' };
    return false;
  },
  routes: [
    { path: '/', name: 'landing', component: landingPage },
    {
      path: '/workspace',
      name: 'home',
      component: homePage,
      meta: { title: 'Workspace' },
    },
    {
      path: '/about',
      name: 'about',
      component: aboutPage,
      meta: { title: 'About' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});

router.afterEach((to) => {
  document.title =
    typeof to.meta.title === 'string'
      ? `${to.meta.title} | ${env.appTitle}`
      : env.appTitle;
});
createApp(App).use(router).use(ui).mount('#app');
