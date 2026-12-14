<script setup>
import { RouterLink } from 'vue-router'
import logoImg from '@/assets/img/logo.png'
import perfilImg from '@/assets/img/header/perfil.png'
import arquivosImg from '@/assets/img/header/arquivos.png'
import forumImg from '@/assets/img/header/forum.png'
import existenciaImg from '@/assets/img/header/existencia.png'
</script>

<template>
  <header class="header">
    <div class="barra-superior">
      <RouterLink to="/" class="logo" aria-label="Início">
        <img :src="logoImg" alt="D.E.M." />
      </RouterLink>

      <nav class="menu">
        <RouterLink to="/perfil" class="atalho">
          <img :src="perfilImg" alt="Perfil" />
        </RouterLink>

        <RouterLink to="/arquivos" class="atalho">
          <img :src="arquivosImg" alt="Arquivos" />
        </RouterLink>

        <RouterLink to="/forum" class="atalho">
          <img :src="forumImg" alt="Fórum" />
        </RouterLink>

        <RouterLink to="/a-existencia" class="atalho">
          <img :src="existenciaImg" alt="A existência" />
        </RouterLink>
      </nav>
    </div>

    <div class="subtitulo">
      <p>Departamento de Evidências e Mistérios</p>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;

}

.barra-superior {
  background-color: #969182;
  padding: 0.7rem 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  box-sizing: border-box;
}

.logo {
  display: inline-flex;
  align-items: center;
}

.logo img {
  height: 52px;
  width: auto;
  display: block;
}

.menu {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.atalho {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: #36434e;
  border: 2px solid #aeb6bd;
  color: #f3f4f6;
  text-decoration: none;
  padding: 0.55rem 1.2rem;
  transition: background-color 0.2s, transform 0.15s;
}

.atalho:hover,
.atalho.router-link-active {
  background-color: #28333c;
  transform: translateY(-1px);
}

.atalho img {
  height: 30px;
  width: auto;
  display: block;
}

.subtitulo {
  height: 36px;
  width: 100%;
  background-color: #3b4852;
  border-bottom: 2px solid rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
}

.subtitulo p {
  margin: 0 0 0 2.2rem;
  padding: 0 6px;
  color: #f3f4f6;
}
</style>