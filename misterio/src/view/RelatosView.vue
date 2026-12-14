<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRelatosStore, type Relato } from '@/stores/relatos'
import { useUsuarioStore } from '@/stores/usuario'

const store = useRelatosStore()
const usuario = useUsuarioStore()
const router = useRouter()
const aba = ref<'relatos' | 'post'>('relatos')
const novo = reactive({ titulo: '', descricao: '' })
const comentando = ref('')
const texto = ref('')

// toda ação precisa de conta
function exigirLogin(acao: () => void) {
  if (usuario.logado) acao()
  else router.push('/perfil')
}
const visiveis = computed(() =>
  store.lista.filter((r) => !(usuario.logado && usuario.conta.ocultos?.includes(r.id))),
)
// X: apaga o meu post; o dos outros só some da minha lista
function fechar(r: Relato) {
  exigirLogin(() => {
    if (r.autor === usuario.conta.username) store.excluir(r.id, r.autor)
    else usuario.marcar('ocultos', r.id)
  })
}
const perfilDe = (nome: string) =>
  usuario.logado && nome === usuario.conta.username ? '/perfil' : `/usuario/${nome}`
function quando(data: number) {
  const h = Math.floor((Date.now() - data) / 3600000)
  return h < 1 ? 'agora há pouco' : `há ${h} h`
}
function postar() {
  exigirLogin(() => {
    if (!novo.titulo.trim() || !novo.descricao.trim()) return
    store.postar(usuario.conta.username, novo.titulo.trim(), novo.descricao.trim())
    novo.titulo = novo.descricao = ''
    aba.value = 'relatos'
  })
}
function comentar(r: Relato) {
  store.comentar(r, usuario.conta.username, texto.value)
  texto.value = comentando.value = ''
}
</script>

<template>
  <main class="relatos">
    <nav>
      <button :class="{ ativo: aba === 'relatos' }" @click="aba = 'relatos'">Relatos</button>
      <button :class="{ ativo: aba === 'post' }" @click="exigirLogin(() => (aba = 'post'))">Post</button>
    </nav>

    <form v-if="aba === 'post'" class="card novo" @submit.prevent="postar">
      <p>@{{ usuario.conta.username }}</p>
      <input v-model="novo.titulo" placeholder="Nome do relato" aria-label="Nome do relato" required />
      <textarea v-model="novo.descricao" rows="6" placeholder="Descrição" aria-label="Descrição" required></textarea>
      <button class="publicar">Publicar</button>
    </form>

    <template v-else>
      <article v-for="r in visiveis" :key="r.id" class="relato">
        <div class="card">
          <p><RouterLink :to="perfilDe(r.autor)">@{{ r.autor }}</RouterLink> – postado {{ quando(r.criadoEm) }}</p>
          <h2>{{ r.titulo }}</h2>
          <p class="caixa">{{ r.descricao }}</p>
        </div>

        <div class="acoes">
          <button :class="{ marcado: usuario.logado && r.curtidas.includes(usuario.conta.username) }"
            aria-label="Curtir" @click="exigirLogin(() => store.curtir(r, usuario.conta.username))">
            <svg viewBox="0 0 24 24"><path d="M12 20 4 12C1 8 6 2 12 8c6-6 11 0 8 4Z" /></svg>
            <small>{{ r.curtidas.length }}</small>
          </button>
          <button :class="{ marcado: usuario.logado && usuario.conta.salvos?.includes(r.id) }"
            aria-label="Salvar" @click="exigirLogin(() => usuario.marcar('salvos', r.id))">
            <svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5Z" /></svg>
          </button>
          <button aria-label="Remover relato" @click="fechar(r)">
            <svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" /></svg>
          </button>
          <button class="balao" aria-label="Comentar" :disabled="r.comentarios.length >= 3"
            @click="exigirLogin(() => (comentando = comentando === r.id ? '' : r.id))">
            <svg viewBox="0 0 24 24"><path d="M4 4h16v13h-4v4l-5-4H4Z" /></svg>
            <small>{{ r.comentarios.length }}/3</small>
          </button>
        </div>

        <div class="comentarios">
          <div v-for="(c, i) in r.comentarios" :key="i" class="card comentario">
            <p><RouterLink :to="perfilDe(c.autor)">@{{ c.autor }}</RouterLink>:</p>
            <p class="caixa">{{ c.texto }}</p>
          </div>
          <form v-if="comentando === r.id" class="card comentario" @submit.prevent="comentar(r)">
            <input v-model="texto" maxlength="200" placeholder="Comente e aperte Enter" aria-label="Comentário" required />
          </form>
        </div>
      </article>
    </template>
  </main>
</template>

<style scoped>
.relatos { max-width: 900px; margin: 0 auto; padding: 2rem 1rem; color: #fff; }
h2, p { margin: 0; font-weight: normal; }
h2 { font-size: 1.1rem; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
button, input, textarea { font: inherit; border: 0; }
button { cursor: pointer; color: #fff; background: none; }
nav { display: flex; margin-bottom: 24px; border-bottom: 2px solid #fff; }
nav button { padding: 8px 32px; }
nav button.ativo { background: #756e62; }
.card { display: grid; gap: 8px; align-content: start; min-width: 0; padding: 12px; background: #756e62; border-radius: 14px; overflow-wrap: anywhere; }
.caixa, input, textarea { background: #a59c8a; color: #fff; border-radius: 10px; padding: 10px; }
input::placeholder, textarea::placeholder { color: #fff; }
.relato { display: grid; grid-template-columns: 1.5fr auto 1fr; gap: 12px; padding: 24px 0; border-bottom: 2px solid #fff; }
.relato .card > .caixa { min-height: 110px; }
.relato .comentario > .caixa { min-height: 32px; }
.acoes { display: flex; flex-direction: column; align-items: center; gap: 12px; padding-top: 56px; }
.acoes button { padding: 0; display: grid; justify-items: center; }
.acoes svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.acoes .marcado svg { fill: currentColor; }
.acoes .balao { margin-top: auto; }
.acoes button:disabled { opacity: 0.5; cursor: default; }
.comentarios { display: grid; gap: 12px; align-content: start; min-width: 0; }
.novo { max-width: 540px; margin: 0 auto; }
.publicar { background: #4d483f; border-radius: 10px; padding: 8px; }
a { color: inherit; }
@media (max-width: 700px) {
  .relato { grid-template-columns: 1fr auto; }
  .comentarios { grid-column: 1 / -1; }
}
</style>