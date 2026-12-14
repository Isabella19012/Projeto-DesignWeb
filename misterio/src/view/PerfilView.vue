<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import LoginForm from '@/components/LoginForm.vue'
import { useArquivosStore } from '@/stores/arquivos'
import { useRelatosStore } from '@/stores/relatos'
import { useUsuarioStore } from '@/stores/usuario'

const store = useUsuarioStore()
const arquivos = useArquivosStore()
const form = reactive({ ...store.conta })
type Aba = 'favoritos' | 'relatos' | 'arquivos' | 'bloqueados'
type Campo = 'favoritos' | 'salvos' | 'bloqueados' | 'ocultos'
const aba = ref<'perfil' | Aba>('perfil')
const titulos: Record<Aba, string> = {
  favoritos: 'Favoritos', relatos: 'Meus relatos', arquivos: 'Meus arquivos', bloqueados: 'Bloqueados',
}
const relatos = useRelatosStore()
const itens = computed(() => {
  const eu = store.conta
  const doArquivo = arquivos.lista.map((a) => ({ id: a.id, texto: `#${a.id} ${a.titulo}`, autor: a.autor, campo: 'favoritos' as Campo }))
  const doRelato = relatos.lista.map((r) => ({ id: r.id, texto: r.titulo, autor: r.autor, campo: 'salvos' as Campo }))
  if (aba.value === 'relatos') return doRelato.filter((r) => r.autor === eu.username)
  if (aba.value === 'arquivos') return doArquivo.filter((a) => a.autor === eu.username)
  if (aba.value === 'bloqueados')
    return [
      ...doArquivo.filter((a) => eu.bloqueados.includes(a.id)).map((a) => ({ ...a, campo: 'bloqueados' as Campo })),
      ...doRelato.filter((r) => eu.ocultos?.includes(r.id)).map((r) => ({ ...r, campo: 'ocultos' as Campo })),
    ]
  return [
    ...doArquivo.filter((a) => eu.favoritos.includes(a.id)),
    ...doRelato.filter((r) => eu.salvos?.includes(r.id)),
  ]
})
// troca os campos quando outra conta entra
watch(() => [store.conta.username, store.logado], () => Object.assign(form, store.conta))
const aviso = ref('')

const cargos = ['Recruta', 'Investigador', 'Detetive', 'Chefe de Departamento', 'Presidente']
const nacionalidades = ['Brasileira', 'Portuguesa', 'Angolana', 'Moçambicana', 'Argentina',
  'Estadunidense', 'Japonesa', 'Outra', 'Desejo não informar']
const idades = Array.from({ length: 121 }, (_, i) => i) // de 0 a 120

function alternar(nova: Aba) {
  aba.value = aba.value === nova ? 'perfil' : nova
}

// diminui a foto antes de salvar, para caber no navegador
async function escolherFoto(evento: Event) {
  const arquivo = (evento.target as HTMLInputElement).files?.[0]
  if (!arquivo) return
  try {
    const imagem = await createImageBitmap(arquivo)
    const lado = Math.min(imagem.width, imagem.height)
    const tela = document.createElement('canvas')
    tela.width = tela.height = 256
    tela.getContext('2d')!.drawImage(imagem, (imagem.width - lado) / 2, (imagem.height - lado) / 2,
      lado, lado, 0, 0, 256, 256)
    store.trocarFoto(tela.toDataURL('image/jpeg', 0.85))
  } catch {
    aviso.value = 'Não deu para usar essa imagem.'
  }
}

function sair() {
  aba.value = 'perfil'
  aviso.value = ''
  store.sair()
}

function salvar() {
  aviso.value = store.salvar({ ...form }) || 'Dados salvos!'
  if (aviso.value === 'Dados salvos!') Object.assign(form, store.conta)
}
</script>

<template>
  <LoginForm v-if="!store.logado" />

  <main v-else class="pagina">

    <div class="perfil">
      <div class="lado">
        <div class="foto">
          <img v-if="store.conta.foto" :src="store.conta.foto" alt="Foto de perfil" />
          <svg v-else viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="42" r="17" />
            <path d="M17 100 C17 54 83 54 83 100" />
          </svg>
        </div>
        <p>@{{ store.conta.username }}</p>
        <label class="trocar">Trocar foto <input type="file" accept="image/*" hidden @change="escolherFoto" /></label>
        <nav>
          <template v-for="(nome, chave) in titulos" :key="chave">
            <button v-if="chave !== 'arquivos' || store.podePublicar" type="button"
              :class="{ ativo: aba === chave }" @click="alternar(chave)">{{ nome }}</button>
          </template>
          <button type="button" class="sair" @click="sair">Sair</button>
        </nav>
      </div>

      <form v-if="aba === 'perfil'" class="dados" @submit.prevent="salvar">
        <h1>Perfil</h1>
        <label>Username <input :value="form.username" readonly /></label>
        <label>Nome <input v-model="form.nome" required /></label>
        <label>Senha <input v-model="form.senha" type="password" required autocomplete="new-password" /></label>
        <label>Idade
          <select v-model="form.idade">
            <option :value="null">Desejo não informar</option>
            <option v-for="n in idades" :key="n" :value="n">{{ n }}</option>
          </select>
        </label>
        <label>Nacionalidade
          <select v-model="form.nacionalidade">
            <option v-for="n in nacionalidades" :key="n">{{ n }}</option>
          </select>
        </label>
        <label>Status
          <select v-model="form.status">
            <option v-for="c in cargos" :key="c">{{ c }}</option>
          </select>
        </label>
        <label class="inteiro">BIO <textarea v-model="form.bio" rows="5"></textarea></label>
        <button>Salvar</button>
        <p role="status">{{ aviso }}</p>
      </form>

      <section v-else>
        <h1>{{ titulos[aba] }}</h1>
        <ul v-if="itens.length">
          <li v-for="item in itens" :key="item.id">
            {{ item.texto }}
            <button v-if="aba === 'bloqueados'" type="button" @click="store.marcar(item.campo, item.id)">
              Desbloquear
            </button>
            <button v-if="aba === 'favoritos'" type="button" @click="store.marcar(item.campo, item.id)">
              Desfavoritar
            </button>
          </li>
        </ul>
        <p v-else>Nada por aqui ainda.</p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.pagina { max-width: 1118px; margin: 5rem auto 3rem; padding: 0 32px; color: #fff; }
h1, p { margin: 0; font-weight: normal; }
nav { display: grid; gap: 12px; margin-top: 20px; }
button, input, select, textarea { font: inherit; border: 0; border-radius: 12px; padding: 10px 14px; }
button { background: #948d80; color: #fff; cursor: pointer; }
button.ativo { outline: 2px solid #fff; }
input, select, textarea { width: 100%; box-sizing: border-box; background: #e0e0e0; color: #222; }
.perfil { display: grid; grid-template-columns: 220px 1fr; gap: 48px; }
.lado { text-align: center; }
.foto { border: 2px solid #ddd; border-radius: 24px; overflow: hidden; }
.foto svg { display: block; width: 100%; fill: none; stroke: #ddd; }
.dados { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px 32px; align-content: start; }
.dados h1, .inteiro { grid-column: 1 / -1; }
label { display: grid; gap: 4px; min-width: 0; }
textarea { resize: vertical; }
input[readonly] { opacity: 0.6; cursor: not-allowed; }
.foto img { display: block; width: 100%; }
.trocar { cursor: pointer; text-decoration: underline; }
button.sair { background: #7a3b36; }
@media (max-width: 800px) {
  .perfil, .dados { grid-template-columns: 1fr; }
  .lado { width: 200px; margin: 0 auto; }
}
</style>