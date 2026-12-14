<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUsuarioStore } from '@/stores/usuario'

const route = useRoute()
const store = useUsuarioStore()
const pessoa = computed(() => store.perfilPublico(String(route.params.username)))
</script>

<template>
  <main class="pagina">
    <template v-if="pessoa">
      <div class="lado">
        <div class="foto">
          <img v-if="pessoa.foto" :src="pessoa.foto" alt="Foto de perfil" />
          <svg v-else viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="42" r="17" />
            <path d="M17 100 C17 54 83 54 83 100" />
          </svg>
        </div>
        <p>@{{ pessoa.username }}</p>
      </div>
      <div class="dados">
        <h1>Perfil</h1>
        <p class="campo inteiro">Nome: {{ pessoa.nome }}</p>
        <p class="campo">Idade: {{ pessoa.idade ?? 'não informada' }}</p>
        <p class="campo">Nacionalidade: {{ pessoa.nacionalidade }}</p>
        <p class="campo">Status: {{ pessoa.status }}</p>
        <p class="campo inteiro bio">BIO: {{ pessoa.bio }}</p>
      </div>
    </template>
    <p v-else>Usuário não encontrado.</p>
  </main>
</template>

<style scoped>
.pagina { display: flex; flex-wrap: wrap; gap: 48px; max-width: 1000px; margin: 0 auto; padding: 2rem; color: #fff; }
h1, p { margin: 0; font-weight: normal; }
.lado { width: 200px; text-align: center; }
.foto { border: 2px solid #ddd; border-radius: 24px; overflow: hidden; }
.foto img, .foto svg { display: block; width: 100%; fill: none; stroke: #ddd; }
.dados { flex: 1; min-width: 260px; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; align-content: start; }
h1, .inteiro { grid-column: 1 / -1; }
.campo { padding: 10px 14px; background: #e0e0e0; color: #222; border-radius: 12px; overflow-wrap: anywhere; }
.bio { min-height: 120px; }
</style>
