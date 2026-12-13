import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export interface Usuario {
  username: string
  nome: string
  senha: string
  idade: number | null // null = desejo não informar
  nacionalidade: string
  status: string
  bio: string
  favoritos: string[]
  bloqueados: string[]
  salvos: string[] // relatos salvos
  ocultos?: string[] // relatos de outras pessoas tirados da lista
}

const CHAVE = 'dem-contas'
const nova = (username: string, nome: string, status: string): Usuario => ({
  username, nome, status, senha: '1234', idade: null,
  nacionalidade: 'Desejo não informar', bio: '', favoritos: [], bloqueados: [], salvos: [],
})

// a chave é o username (em minúsculas), por isso não repete
function carregar() {
  const contas: Record<string, Usuario> = {
    admin: nova('admin', 'Adm', 'Presidente'),
    usuariox: nova('usuariox', 'Usuário X', 'Recruta'),
    investigador_1: nova('investigador_1', 'Investigador', 'Investigador'),
  }
  try {
    const antiga = JSON.parse(localStorage.getItem('dem-conta') ?? '{}')
    Object.assign(contas.admin!, antiga)
    Object.assign(contas, JSON.parse(localStorage.getItem(CHAVE) ?? '{}'))
  } catch {
    // dados estragados: usa as contas iniciais
  }
  return contas
}

export const useUsuarioStore = defineStore('usuario', () => {
  const contas = ref(carregar())
  const atual = ref('')
  const logado = computed(() => atual.value !== '')
  const conta = computed(() => contas.value[atual.value || 'admin']!)
  const podePublicar = computed(
    () => logado.value && ['Detetive', 'Chefe de Departamento', 'Presidente'].includes(conta.value.status),
  )
  const gravar = () => localStorage.setItem(CHAVE, JSON.stringify(contas.value))

  function entrar(username: string, senha: string) {
    const chave = username.trim().replace(/^@/, '').toLowerCase()
    const ok = Object.hasOwn(contas.value, chave) && contas.value[chave]!.senha === senha
    if (ok) atual.value = chave
    return ok
  }

  function salvar(dados: Usuario) {
    const nome = dados.nome.trim()
    if (!nome || !dados.senha) return 'Preencha nome e senha.'
    const { senha, idade, nacionalidade, status, bio } = dados
    Object.assign(conta.value, { nome, senha, idade, nacionalidade, status, bio })
    gravar()
    return ''
  }

  function marcar(campo: 'favoritos' | 'bloqueados' | 'salvos' | 'ocultos', id: string) {
    const lista = conta.value[campo] ?? []
    conta.value[campo] = lista.includes(id) ? lista.filter((i) => i !== id) : [...lista, id]
    gravar()
  }

  function desbloquearTodos() {
    conta.value.bloqueados = []
    gravar()
  }

  return { conta, logado, podePublicar, entrar, salvar, marcar, desbloquearTodos }
})