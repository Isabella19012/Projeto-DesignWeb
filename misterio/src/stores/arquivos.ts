import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useUsuarioStore } from './usuario'

export const zonas = ['Casos Encerrados', 'Zona Cinzenta', 'Farsas & Folclore'] as const

export interface Evidencia {
  tipo: 'Imagem' | 'Testemunho' | 'Documento' | 'Site'
  texto: string
  url?: string
  imagem?: string // nome do arquivo em img/arquivos
}

interface Base {
  id: string
  autor?: string
  titulo: string
  referencias: { texto: string; url: string }[]
  data: string
  local: string
  status: (typeof zonas)[number]
  perguntas: string[]
  descricao: string
  evidencias: Evidencia[]
}

// tudo é obrigatório; no mapa vale a imagem OU as coordenadas
export type Arquivo = Base &
  ({ mapa: string; coordenadas?: string } | { coordenadas: string; mapa?: string })

const arquivos: Arquivo[] = [
  {
    id: '001',
    titulo: 'O Caso das Máscaras de Chumbo',
    referencias: [
      { texto: 'Wikipedia: Lead masks case', url: 'https://en.wikipedia.org/wiki/Lead_masks_case' },
      { texto: 'All That’s Interesting', url: 'https://allthatsinteresting.com/lead-masks-case' },
    ],
    data: '20 de agosto de 1966 (descoberta)',
    local: 'Morro do Vintém, Niterói (RJ), Brasil',
    status: 'Zona Cinzenta',
    perguntas: [
      'O que os dois foram fazer no alto do morro?',
      'O que eram as cápsulas citadas no bilhete?',
      'Para que serviam as máscaras de chumbo?',
      'Que “sinal” eles esperavam?',
    ],
    descricao:
      'Os técnicos em eletrônica Manoel Pereira da Cruz e Miguel José Viana saíram de Campos dos Goytacazes em 17 de agosto de 1966. Dias depois, um garoto que soltava pipa encontrou os dois mortos, lado a lado, no Morro do Vintém. Usavam capas de chuva e, junto deles, havia máscaras de chumbo e um bilhete com instruções. Não havia sinais de violência, e a investigação nunca chegou a uma conclusão.',
    evidencias: [
      { tipo: 'Documento', texto: 'Bilhete: “16:30hs está no local determinado 18:30hs ingerir cápsula, após efeito proteger metais aguardar sinal máscara”.' },
      { tipo: 'Testemunho', texto: 'Um garoto que soltava pipa avistou os corpos e avisou as autoridades.' },
      { tipo: 'Documento', texto: 'Máscaras de chumbo, do tipo associado à proteção contra radiação.' },
    ],
    mapa: 'mapa.png',
  },
  {
    id: '002',
    titulo: 'O Incidente do Passo Dyatlov',
    referencias: [
      { texto: 'TASS: conclusão de 2020', url: 'https://tass.com/emergencies/1177345/amp' },
      { texto: 'History: por que ainda intriga', url: 'https://www.history.com/news/dyatlov-pass-incident-soviet-hiker-death-mystery' },
    ],
    data: '1 e 2 de fevereiro de 1959',
    local: 'Kholat Syakhl, Montes Urais, União Soviética',
    status: 'Casos Encerrados',
    perguntas: [
      'O que fez o grupo abandonar a barraca?',
      'Como alguns sofreram ferimentos tão graves?',
      'Uma avalanche explica tudo?',
    ],
    descricao:
      'Nove integrantes de uma expedição liderada por Igor Dyatlov morreram nos Montes Urais. A barraca foi achada abandonada e muito danificada. A maioria morreu de hipotermia e alguns tinham ferimentos graves. Em 2020, a promotoria russa concluiu que uma avalanche causou a tragédia, mas a explicação ainda é debatida.',
    evidencias: [
      { tipo: 'Documento', texto: 'Diários e filmes fotográficos recuperados do acampamento.' },
      { tipo: 'Testemunho', texto: 'Equipes de busca encontraram a barraca em 26 de fevereiro.' },
      { tipo: 'Site', texto: 'Acervo sobre a investigação', url: 'https://dyatlovpass.com/prosecutors-investigation' },
    ],
    coordenadas: '61°45′16″N 59°26′42″E',
  },
]

// ordem sorteada a cada atualização da página (F5)
function embaralhar<T>(lista: T[]) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j]!, copia[i]!]
  }
  return copia
}

const CHAVE = 'dem-arquivos'
function carregar(): Arquivo[] {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
  } catch {
    return []
  }
}

export const useArquivosStore = defineStore('arquivos', () => {
  const criados = carregar()
  const lista = ref<Arquivo[]>(embaralhar([...arquivos, ...criados]))

  function adicionar(novo: Arquivo) {
    const id = String(Math.max(...lista.value.map((a) => Number(a.id))) + 1).padStart(3, '0')
    const completo = { ...novo, id, autor: useUsuarioStore().conta.username }
    // se o navegador não tiver espaço (mapa grande), dá erro e nada é adicionado
    localStorage.setItem(CHAVE, JSON.stringify([...criados, completo]))
    criados.push(completo)
    lista.value.push(completo)
  }

  return { lista, adicionar }
})