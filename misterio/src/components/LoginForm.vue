<script setup lang="ts">
import { ref } from 'vue'
import { useUsuarioStore } from '@/stores/usuario'

const store = useUsuarioStore()
const username = ref('')
const senha = ref('')
const erro = ref('')

function enviar() {
  erro.value = store.entrar(username.value, senha.value) ? '' : 'Username ou senha incorretos.'
}
</script>

<template>
  <form class="login" @submit.prevent="enviar">
    <h1>Entrar</h1>
    <label>Username <input v-model="username" required autocomplete="username" /></label>
    <label>Senha <input v-model="senha" type="password" required autocomplete="current-password" /></label>
    <p v-if="erro" role="alert">{{ erro }}</p>
    <button>Entrar</button>
  </form>
</template>

<style scoped>
.login {
  display: grid;
  gap: 16px;
  max-width: 340px;
  margin: 7rem auto;
  padding: 0 24px;
  color: #fff;
}
h1, p { margin: 0; }
label { display: grid; gap: 4px; }
input, button { font: inherit; padding: 10px 14px; border: 0; border-radius: 12px; }
input { background: #e0e0e0; color: #222; }
button { background: #948d80; color: #fff; cursor: pointer; }
</style>