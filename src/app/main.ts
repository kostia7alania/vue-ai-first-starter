import './style.css';
import ui from '@nuxt/ui/vue-plugin';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { homePage } from '@/pages/home';
import { aboutPage } from '@/pages/about';
import App from './App.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: homePage },
    { path: '/about', name: 'about', component: aboutPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});

createApp(App).use(router).use(ui).mount('#app');
