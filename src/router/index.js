import { createRouter, createWebHistory } from 'vue-router';
import AboutMe from '../views/AboutMe.vue';
import Skills from '../views/Skills.vue';
import Tools from '../views/Tools.vue';
import Contact from '../views/Contact.vue';

const routes = [
  { path: '/aboutme', name: 'AboutMe', component: AboutMe },
  { path: '/skills', name: 'Skills', component: Skills },
  { path: '/tools', name: 'Tools', component: Tools },
  { path: '/contact', name: 'Contact', component: Contact },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
