import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export interface Relato {
  id: string
  autor: string // username
  titulo: string
  descricao: string
  criadoEm: number
  curtidas: string[]
  comentarios: { autor: string; texto: string }[]
}

const CHAVE = 'dem-relatos'
const horas = (h: number) => Date.now() - h * 3600000
const iniciais: Relato[] = [
  { id: '1', autor: 'usuariox', titulo: 'Caso nº 001: Máscaras de Chumbo', criadoEm: horas(3), curtidas: [],
    descricao: 'Acho que o bilhete era um ritual. Ninguém sobe um morro com máscara de chumbo à toa.',
    comentarios: [{ autor: 'investigador_1', texto: 'E as cápsulas? Essa parte ainda não fecha.' }] },
  { id: '2', autor: 'investigador_1', titulo: 'Caso nº 002: Passo Dyatlov', criadoEm: horas(20), curtidas: [],
    descricao: 'Avalanche explica a saída da barraca, mas ainda tenho dúvidas sobre os ferimentos.', comentarios: [] },
]

function carregar(): Relato[] {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? 'null') ?? iniciais
  } catch {
    return iniciais
  }
}

export const useRelatosStore = defineStore('relatos', () => {
  const lista = ref(carregar())
  watch(lista, () => localStorage.setItem(CHAVE, JSON.stringify(lista.value)), { deep: true })

  function postar(autor: string, titulo: string, descricao: string) {
    lista.value.unshift({ id: String(Date.now()), autor, titulo, descricao, criadoEm: Date.now(), curtidas: [], comentarios: [] })
  }
  function excluir(id: string, autor: string) {
    lista.value = lista.value.filter((r) => r.id !== id || r.autor !== autor)
  }
  function curtir(r: Relato, quem: string) {
    r.curtidas = r.curtidas.includes(quem) ? r.curtidas.filter((u) => u !== quem) : [...r.curtidas, quem]
  }
  function comentar(r: Relato, autor: string, texto: string) {
    if (texto.trim() && r.comentarios.length < 3) r.comentarios.push({ autor, texto: texto.trim() })
  }

  return { lista, postar, excluir, curtir, comentar }
})