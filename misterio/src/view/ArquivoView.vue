<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import NovoArquivo from '@/components/NovoArquivo.vue'
import { useUsuarioStore } from '@/stores/usuario'
import { useArquivosStore, zonas } from '@/stores/arquivos'

const store = useArquivosStore()
const usuario = useUsuarioStore()
const router = useRouter()
const adicionando = ref(false)
const podeAdicionar = computed(
  () => usuario.logado && ['Detetive', 'Chefe de Departamento', 'Presidente'].includes(usuario.conta.status),
)
const zona = ref('')
const indice = ref(0)
const ampliado = ref<HTMLDialogElement>()

const lista = computed(() => store.lista.filter(
  (a) =>
    (!zona.value || a.status === zona.value) &&
    !(usuario.logado && usuario.conta.bloqueados.includes(a.id)),
))
const arquivo = computed(() => lista.value[indice.value])
const meu = computed(() => usuario.logado && arquivo.value?.autor === usuario.conta.username)

function filtrar(nova: string) {
  zona.value = zona.value === nova ? '' : nova // clicar de novo mostra todos
  indice.value = 0
}

// favoritar e bloquear precisam de conta
function marcar(campo: 'favoritos' | 'bloqueados') {
  if (!usuario.logado) return router.push('/perfil')
  if (arquivo.value) usuario.marcar(campo, arquivo.value.id)
  indice.value = Math.max(0, Math.min(indice.value, lista.value.length - 1))
}

const imagens = import.meta.glob('@/assets/img/arquivos/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>
const imagem = (nome: string) =>
  nome.startsWith('data:')
    ? nome
    : Object.entries(imagens).find(([caminho]) => caminho.endsWith('/' + nome))?.[1]
</script>

<template>
  <main class="arquivos">
    <div class="topo">
      <nav>
        <button v-for="z in zonas" :key="z" :class="{ ativo: zona === z }" @click="filtrar(z)">{{ z }}</button>
      </nav>
      <nav>
        <button v-if="!meu" :disabled="!arquivo" @click="marcar('bloqueados')">Bloquear arquivo</button>        <button v-if="podeAdicionar" :class="{ ativo: adicionando }" @click="adicionando = !adicionando">
          Adicionar arquivo
        </button>
        <button :disabled="!arquivo" :class="{ ativo: arquivo && usuario.logado && usuario.conta.favoritos.includes(arquivo.id) }"
          @click="marcar('favoritos')">Favoritar arquivo</button>
      </nav>
    </div>
    <button v-if="usuario.logado && usuario.conta.bloqueados.length" class="desbloquear"
      @click="usuario.desbloquearTodos()">Desbloquear todos ({{ usuario.conta.bloqueados.length }})</button>

    <NovoArquivo v-if="adicionando && podeAdicionar" @pronto="adicionando = false" />

    <article v-if="arquivo && !adicionando" class="ficha">
      <section>
        <h1><span>ARQUIVO #{{ arquivo.id }} — {{ arquivo.titulo }}</span></h1>
        <h2>Referências:</h2>
        <ul class="linhas">
          <li v-for="r in arquivo.referencias" :key="r.url">
            <a :href="r.url" target="_blank" rel="noopener">{{ r.texto }}</a>
          </li>
        </ul>
      </section>
      <section>
        <div class="par">
          <h2>Data:</h2>
          <p class="linhas">{{ arquivo.data }}</p>
        </div>
        <div class="par">
          <h2>Local:</h2>
          <p class="linhas">{{ arquivo.local }}</p>
        </div>
        <div class="par">
          <h2>Status:</h2>
          <p class="linhas">{{ arquivo.status }}</p>
        </div>
      </section>
      <section>
        <h2>Perguntas:</h2>
        <ul class="linhas">
          <li v-for="p in arquivo.perguntas" :key="p">{{ p }}</li>
        </ul>
      </section>
      <section>
        <h2>Mapa:</h2>
        <button v-if="arquivo.mapa && imagem(arquivo.mapa)" class="mapa" title="Ampliar mapa"
          @click="ampliado?.showModal()">
          <img :src="imagem(arquivo.mapa)" :alt="'Mapa: ' + arquivo.local" />
        </button>
        <p v-if="arquivo.coordenadas" class="linhas">{{ arquivo.coordenadas }}</p>
        <p v-else-if="!imagem(arquivo.mapa ?? '')" class="linhas">Mapa não encontrado.</p>
      </section>
      <section>
        <h2>Descrição:</h2>
        <p class="linhas longa">{{ arquivo.descricao }}</p>
      </section>
      <section>
        <h2>Evidências:</h2>
        <ul class="linhas longa">
          <li v-for="e in arquivo.evidencias" :key="e.texto">
            <strong>{{ e.tipo }}:</strong>
            <a v-if="e.url" :href="e.url" target="_blank" rel="noopener">{{ e.texto }}</a>
            <template v-else> {{ e.texto }}</template>
            <img v-if="e.imagem && imagem(e.imagem)" :src="imagem(e.imagem)" :alt="e.texto" />
          </li>
        </ul>
      </section>
    </article>
    <p v-else-if="!adicionando" class="vazio">Nenhum arquivo nesta zona.</p>

    <div v-if="arquivo && !adicionando" class="paginas">
      <button class="seta esquerda" :class="{ oculta: indice === 0 }" aria-label="Arquivo anterior"
        @click="indice--">
        <img v-if="imagem('seta.png')" :src="imagem('seta.png')" alt="" />
        <span v-else>➜</span>
      </button>
      <p>arquivo nº {{ indice + 1 }} de {{ lista.length }} arquivos</p>
      <button class="seta" :class="{ oculta: indice >= lista.length - 1 }" aria-label="Próximo arquivo"
        @click="indice++">
        <img v-if="imagem('seta.png')" :src="imagem('seta.png')" alt="" />
        <span v-else>➜</span>
      </button>
    </div>

    <dialog ref="ampliado" @click="ampliado?.close()">
      <img v-if="arquivo?.mapa" :src="imagem(arquivo.mapa)" alt="Mapa ampliado" />
    </dialog>
  </main>
</template>

<style scoped>
.arquivos { max-width: 900px; margin: 5rem auto 2rem; padding: 0 1rem; }
button { font: inherit; cursor: pointer; border: 0; }
button:disabled { opacity: 0.5; cursor: default; }
h1, h2, p, ul { margin: 0; font-weight: normal; }
h1 { font-size: 0.95rem; margin: -6px -12px 8px; }
h1 span {
  position: relative;
  display: inline-block;
  max-width: calc(100% - 40px);
  padding: 4px 8px;
  border-bottom: 1px solid #6b665c;
}
h1 span::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: -1px;
  width: 1px;
  height: 122%;
  background: #6b665c;
  transform: rotate(35deg);
  transform-origin: bottom;
}h2 { font-size: 0.9rem; margin: 6px 0 4px; }

/* abas: 1rem mais largas que a ficha de cada lado */
.topo { margin: 0 0 24px; background: #ddd; }nav { display: flex; border-bottom: 1px solid #6b665c; }
nav button { flex: 1; padding: 14px 8px; background: none; color: #5a554b; font-size: 1.05rem; }
nav button + button { border-left: 1px solid #6b665c; }
nav button.ativo { background: #a8a49d; color: #fff; }
.desbloquear { display: block; margin: -12px 0 12px auto; background: none; color: #ddd; text-decoration: underline; }

.ficha { display: grid; grid-template-columns: 1.35fr 1fr; padding-bottom: 40px; background: #ddd; color: #4d483f; }
.ficha section { min-width: 0; padding: 6px 12px 16px; overflow-wrap: anywhere; border-bottom: 1px solid #8a857c; }
.ficha section:nth-child(odd) { border-right: 1px solid #8a857c; }
.par { display: grid; grid-template-columns: 52px 1fr; align-items: start; gap: 6px; margin-top: 8px; }
.par h2 { margin-top: 4px; }
a { color: inherit; }

/* caixas cinza do Figma, com linhas de caderno */
.linhas {
  list-style: none;
  padding: 0 8px;
  line-height: 28px;
  min-height: 28px;
  font-size: 0.9rem;
  color: #222;
  background: repeating-linear-gradient(transparent 0 27px, #6f6a61 27px 28px) #a8a49d;
}
.longa { min-height: 196px; }
.linhas img { display: block; width: 100%; }

.mapa { display: block; width: 100%; padding: 6px; background: #a8a49d; cursor: zoom-in; }
.mapa img { display: block; width: 100%; }
dialog { padding: 0; border: 0; max-width: 95vw; cursor: zoom-out; }
dialog img { display: block; max-width: 95vw; max-height: 90vh; }
dialog::backdrop { background: rgb(0 0 0 / 0.8); }

.paginas { display: flex; justify-content: center; align-items: center; gap: 44px; margin-top: 40px; }
.paginas p { min-width: 180px; padding: 4px 24px; background: #ddd; color: #222; text-align: center; }
.seta { background: none; padding: 0; width: 44px; color: #ddd; font-size: 2rem; }
.seta img { display: block; width: 100%; }
.esquerda > * { display: block; transform: scaleX(-1); } /* inverte a mesma seta */
.oculta { visibility: hidden; }
.vazio { text-align: center; color: #fff; padding: 80px 0; }

@media (max-width: 700px) {
  .ficha { grid-template-columns: 1fr; }
  .ficha section:nth-child(odd) { border-right: 0; }
  nav button { font-size: 0.85rem; }
  .paginas { gap: 12px; }
}
</style>