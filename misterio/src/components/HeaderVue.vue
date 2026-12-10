<script setup>
import { RouterLink } from 'vue-router'
import lupaImg from '@/assets/img/lupa.png'
import perfilImg from '@/assets/img/perfil.png'
import arquivosImg from '@/assets/img/arquivos.png'
import forumImg from '@/assets/img/forum.png'
import existenciaImg from '@/assets/img/existencia.png'
</script>

<template>
  <header class="navbar">
    <nav class="nav-lista">
      <RouterLink to="/" class="nav-link">
        <img :src="lupaImg" alt="Início" class="img-lupa" />
      </RouterLink>

      <RouterLink to="/perfil" class="nav-link">
        <img :src="perfilImg" alt="Perfil" />
      </RouterLink>

      <RouterLink to="/arquivos" class="nav-link">
        <img :src="arquivosImg" alt="Arquivos" />
      </RouterLink>

      <RouterLink to="/forum" class="nav-link">
        <img :src="forumImg" alt="Fórum" />
      </RouterLink>

      <RouterLink to="/a-existencia" class="nav-link">
        <img :src="existenciaImg" alt="A existência" />
      </RouterLink>
    </nav>
  </header>
</template>
<style>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 76px; /* mesma altura que usares no padding-top do conteúdo */
  background-color: #4f687d;
  padding: 0 2.5rem;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  z-index: 100;
}

.nav-lista {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-link img {
  height: 36px;
  width: auto;
  max-width: none;
  display: block;
}

.nav-link .img-lupa {
  height: 90px;
}
</style>
