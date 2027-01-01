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
import App from './app-shell.vue';

const router = createRouter({
  history:
    import.meta.env.VITE_HASH_ROUTER === '1'
      ? createWebHashHistory(import.meta.env.BASE_URL)
      : createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'landing', component: landingPage },
    { path: '/workspace', name: 'home', component: homePage },
    { path: '/about', name: 'about', component: aboutPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});

createApp(App).use(router).use(ui).mount('#app');
