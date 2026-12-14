<script setup lang="ts">
import { ref } from 'vue'
import { useUsuarioStore } from '@/stores/usuario'

const store = useUsuarioStore()
const username = ref('')
const senha = ref('')
const erro = ref('')
const nome = ref('')
const criando = ref(false)

function trocarModo() {
  criando.value = !criando.value
  erro.value = senha.value = ''
}

function enviar() {
  if (criando.value) {
    erro.value = store.cadastrar(username.value, nome.value, senha.value)
    return
  }
  erro.value = store.entrar(username.value, senha.value) ? '' : 'Username ou senha incorretos.'
}
</script>

<template>
  <form class="login" @submit.prevent="enviar">
    <h1>{{ criando ? 'Criar conta' : 'Entrar' }}</h1>
    <label>Username <input v-model="username" required autocomplete="username" /></label>
    <label v-if="criando">Nome <input v-model="nome" required autocomplete="name" /></label>
    <label>Senha <input v-model="senha" type="password" required :autocomplete="criando ? 'new-password' : 'current-password'" /></label>
    <p v-if="erro" role="alert">{{ erro }}</p>
    <button>{{ criando ? 'Criar conta' : 'Entrar' }}</button>
    <button type="button" class="link" @click="trocarModo">
      {{ criando ? 'Já tenho conta' : 'Criar conta' }}
    </button>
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
.link { background: none; text-decoration: underline; }
</style>