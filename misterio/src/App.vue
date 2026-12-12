<script setup>
import { RouterView } from 'vue-router'
import Header from './components/HeaderVue.vue'
import Footer from './components/FooterVue.vue'
import CardPadrao from './components/CardPadrao.vue'
</script>

<template>
  <div class="app-container">
    <Header/>

    <main class="conteudo-principal">
      <RouterView />
      <CardPadrao/>
    </main>

    <Footer/>
  </div>
</template>

<style>

#app {
  max-width: none;
  display: block;
}
</style>

<style scoped>
.app-container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.conteudo-principal {
  flex: 1;
  width: 100%;
  box-sizing: border-box;
  background-image:
    linear-gradient(rgba(73, 163, 254, 0.2)),
    url('@/assets/img/fundo_principal.png');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}
</style>
