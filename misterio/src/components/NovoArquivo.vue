<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useArquivosStore, zonas, type Arquivo, type Evidencia } from '@/stores/arquivos'

const emit = defineEmits<{ pronto: [] }>()
const store = useArquivosStore()
const erro = ref('')
const f = reactive({
  titulo: '', referencias: '', data: '', local: '', status: 'Zona Cinzenta' as Arquivo['status'],
  perguntas: '', descricao: '', evidencias: '', tipo: 'Documento' as Evidencia['tipo'],
  mapa: '', coordenadas: '',
})
const linhas = (texto: string) => texto.split('\n').map((l) => l.trim()).filter(Boolean)

function lerMapa(evento: Event) {
  const arquivo = (evento.target as HTMLInputElement).files?.[0]
  if (!arquivo) return
  const leitor = new FileReader()
  leitor.onload = () => (f.mapa = leitor.result as string)
  leitor.readAsDataURL(arquivo)
}

function enviar() {
  const textos = [f.titulo, f.referencias, f.data, f.local, f.perguntas, f.descricao, f.evidencias]
  if (textos.some((t) => !t.trim())) return (erro.value = 'Preencha todos os campos.')
  if (!f.mapa && !f.coordenadas.trim()) return (erro.value = 'Envie um mapa ou informe as coordenadas.')
  try {
    store.adicionar({
      id: '', titulo: f.titulo, data: f.data, local: f.local, status: f.status, descricao: f.descricao,
      referencias: linhas(f.referencias).map((url) => ({ texto: url, url })),
      perguntas: linhas(f.perguntas),
      evidencias: linhas(f.evidencias).map((texto) => ({ tipo: f.tipo, texto })),
      mapa: f.mapa || undefined,
      coordenadas: f.coordenadas,
    })
    emit('pronto')
  } catch {
    erro.value = 'Não deu para salvar. Tente um mapa menor.'
  }
}
</script>

<template>
  <form class="novo" @submit.prevent="enviar">
    <label>Título <input v-model="f.titulo" /></label>
    <label>Referências (um link por linha) <textarea v-model="f.referencias" rows="2"></textarea></label>
    <label>Data <input v-model="f.data" /></label>
    <label>Local <input v-model="f.local" /></label>
    <label>Status
      <select v-model="f.status"><option v-for="z in zonas" :key="z">{{ z }}</option></select>
    </label>
    <label>Perguntas (uma por linha) <textarea v-model="f.perguntas" rows="3"></textarea></label>
    <label>Descrição <textarea v-model="f.descricao" rows="5"></textarea></label>
    <label>Tipo das evidências
      <select v-model="f.tipo">
        <option>Imagem</option><option>Testemunho</option><option>Documento</option><option>Site</option>
      </select>
    </label>
    <label>Evidências (uma por linha) <textarea v-model="f.evidencias" rows="3"></textarea></label>
    <label>Mapa (imagem) <input type="file" accept="image/*" @change="lerMapa" /></label>
    <label>ou coordenadas <input v-model="f.coordenadas" /></label>
    <p v-if="erro" role="alert">{{ erro }}</p>
    <button>Salvar arquivo</button>
  </form>
</template>

<style scoped>
.novo { display: grid; gap: 10px; padding: 16px; background: #ddd; color: #37332c; }
label { display: grid; gap: 2px; }
p { margin: 0; }
input, select, textarea, button { font: inherit; padding: 6px 8px; border: 0; }
input, select, textarea { background: #a8a49d; color: #222; }
button { background: #4d483f; color: #fff; cursor: pointer; }
</style>