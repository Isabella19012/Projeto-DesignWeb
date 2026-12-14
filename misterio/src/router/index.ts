import { createRouter, createWebHistory } from 'vue-router'
import Home from "@/view/HomeView.vue"
import Perfil from "@/view/PerfilView.vue"
import Arquivos from "@/view/ArquivoView.vue"
import Forum from "@/view/RelatosView.vue"
import Existencia from "@/view/ExistenciaView.vue"
import PerfilPublico from "@/view/PerfilPublicoView.vue"

const routes= [
  {
  path: '/',
  name: "Home",
  component:Home    
  },
  {
  path: '/perfil',
  name: "Perfil",
  component:Perfil    
  },
  {
  path: '/arquivos',
  name: "Arquivos",
  component:Arquivos    
  },
  {
  path: '/forum',
  name: "Forum",
  component:Forum    
  },
  {
  path: '/a-existencia',
  name: "Existencia",
  component:Existencia    
  },
  {
  path: '/usuario/:username',
  name: "PerfilPublico",
  component:PerfilPublico    
  }
] 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
export default router
