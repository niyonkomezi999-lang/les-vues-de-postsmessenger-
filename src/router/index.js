
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'home', component: HomeView},
    {
      path: '/inscription',
      name: 'inscription',
      component: () => import('../pages/InscriptionView.vue')
    },
    {
      path: '/connexion',
      name: 'connexion',
      component: () => import('../pages/ConnexionView.vue')
    },
    {
      path: '/utilisateurs',
      name: 'utilisateurs',
      component: () => import('../pages/UsersView.vue')
    },
    {
    path: '/creer',
    name: 'creer',
    component: () => import('../pages/CreerView.vue')
    },
    {
    path: '/publications',
    name: 'publications',
    component: () => import('../pages/PublicationsView.vue')
    },
    {
      path: '/publications-utilisateur', 
      name: 'user-posts',
      component: () => import('../pages/UserPostsView.vue')
    }
  ]
})


export default router
