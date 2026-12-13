<script setup lang="ts">
import QuadroCard from '@/components/QuadroCard.vue'
import clip from '@/assets/img/clip.png'
import lupa from '@/assets/img/lupa.png'

const nomes = {
  feliz: 'feliz.png',
  bobo: 'bobo.png',
  seria: 'seria.png',
  assobio: 'assobio.png',
  rabisco: 'estrela_rabisco.png',
  montanha: 'desenho1.png',
  escritorio: 'desenho2.png',
  grama: 'desenho3.png',
}
const soltos = ['feliz', 'bobo', 'seria', 'assobio', 'rabisco'] as const
const desenhos = ['montanha', 'escritorio', 'grama'] as const
const arquivos = import.meta.glob('@/assets/img/detalhes/*', {
  eager: true,
  import: 'default',
}) as Record<string, string>
const detalhe = (nome: string) =>
  Object.entries(arquivos).find(([caminho]) => caminho.endsWith('/' + nome))?.[1]

// posições em % da área: [esquerda, topo]
const estrelas = [[48, 3.8], [82.5, 6], [65, 30], [80.5, 31], [28.5, 36], [65, 33], [80.5, 33.5], [4, 47],
  [44, 56], [57, 67.5], [89, 66], [11.5, 73.5], [21, 76.5], [66.5, 86.5], [40, 93], [80, 98]]
const luas = [[72.5, 5], [40, 30.5], [91, 33.5], [9, 52], [47, 66.5], [71.5, 71.5], [86, 75],
  [29, 75.5], [35, 88], [63.5, 95]]
</script>

<template>
  <main class="home">
    <div class="mural">
      <span v-for="([x, y], i) in estrelas" :key="'e' + i" class="enfeite"
        :style="{ left: x + '%', top: y + '%' }" aria-hidden="true">★</span>
      <span v-for="([x, y], i) in luas" :key="'l' + i" class="enfeite"
        :style="{ left: x + '%', top: y + '%' }" aria-hidden="true">☾</span>

      <QuadroCard class="intro">
        <img :src="clip" alt="" class="clip" />
        <p>
          Criamos este espaço para você investigar, teorizar e mergulhar nos mistérios mais
          intrigantes sem medo. Solte a curiosidade, compartilhe seus próprios relatos e faça
          parte dessa experiência
        </p>
      </QuadroCard>

      <QuadroCard class="faixa f1">
        <p>ARQUIVO DE CASOS E TEORIAS ou EXPLORE O QUE FICOU SEM RESPOSTA</p>
      </QuadroCard>
      <QuadroCard class="faixa f2">
        <p>Nem todo mistério tem resposta pronta — alguns começam exatamente onde você para para olhar melhor.</p>
      </QuadroCard>
      <QuadroCard class="faixa f3">
        <p>Abra um dossiê, leia os relatos e monte a sua própria leitura do que aconteceu.</p>
      </QuadroCard>

      <img :src="lupa" alt="" class="lupa" />
      <template v-for="n in soltos" :key="n">
        <img v-if="detalhe(nomes[n])" :src="detalhe(nomes[n])" alt="" :class="['solto', n]" />
      </template>

      <QuadroCard class="numero visitas"><p>+ de 40 mil de<br />visitas semanais!</p></QuadroCard>
      <QuadroCard class="numero casos"><p>+ de 400 arquivos<br />revisados!</p></QuadroCard>
      <QuadroCard class="numero confianca">
        <p>Credibilidade<br />e honestidade<br />garantidas!</p>
      </QuadroCard>

      <QuadroCard class="numero relatos">
        <p>+ de 15 mil relatos</p>
        <small>analisados e filtrados antes de entrar no arquivo</small>
      </QuadroCard>
      <QuadroCard class="numero sensacao">
        <p>Sem sensacionalismo</p>
        <small>aqui fato, pista e teoria ficam bem separados</small>
      </QuadroCard>

      <template v-for="d in desenhos" :key="d">
        <img v-if="detalhe(nomes[d])" :src="detalhe(nomes[d])" alt="" :class="['desenho', d]" />
      </template>
    </div>
  </main>
</template>

<style scoped>
.home {
  margin-top: 5rem;
}

/* área com a mesma proporção do Figma */
.mural {
  position: relative;
  container-type: inline-size;
  max-width: 1118px;
  aspect-ratio: 1118 / 1360;
  margin: 0 auto;
}
.mural > * { position: absolute; margin: 0; }
p { margin: 0; line-height: 1.6; }

.intro { left: 6.8%; top: 6.8%; width: 30.5%; height: 24.4%; font-size: 1.55cqw; text-transform: uppercase; }
.clip { position: absolute; top: -3%; left: 3%; width: 11%; }

.faixa { height: 4.2%; padding: 4px 4.5cqw; font-size: 1.3cqw; }
.faixa p { line-height: 1.5; }
.f1 { left: 43%; top: 11.1%; width: 48.3%; text-align: center; }
.f2 { left: 40.6%; top: 17.7%; width: 48.3%; }
.f3 { left: 46.9%; top: 24.2%; width: 48.3%; }

.lupa { left: 90%; top: 17.3%; width: 8%; }
.solto { width: 5.5%; }
.feliz { left: 93%; top: 32%; }
.bobo { left: 21%; top: 54%; }
.seria { left: 48%; top: 49%; }
.assobio { left: 85%; top: 93%; }
.rabisco { left: 3.7%; top: 68.5%; }

.numero, .desenho { width: 26%; height: 11.6%; }
.numero { padding: 1cqw 2.5cqw; font-size: 2.1cqw; text-align: center; }
.numero small { font-size: 1.2cqw; }
.visitas { left: 6.8%; top: 40.4%; }
.casos { left: 39.8%; top: 34.5%; }
.confianca { left: 69%; top: 40.5%; }
.relatos { left: 15.3%; top: 59.6%; }
.sensacao { left: 59.3%; top: 55.6%; }

.desenho { object-fit: contain; }
.montanha { left: 5.4%; top: 80.7%; }
.escritorio { left: 37.3%; top: 74.3%; }
.grama { left: 70.1%; top: 77.6%; }

.enfeite { color: #ddd; font-size: 2.4cqw; }

/* celular: tudo em uma coluna */
@media (max-width: 800px) {
  .mural {
    aspect-ratio: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 32px 0;
  }
  .mural > .intro,
  .mural > .faixa,
  .mural > .numero,
  .mural > .desenho {
    position: relative;
    inset: auto;
    width: 100%;
    height: auto;
    min-height: 90px;
    font-size: 1.1rem;
  }
  .mural > .desenho { height: 160px; }
  .numero small { font-size: 0.85rem; }
  .mural > .enfeite,
  .mural > .lupa,
  .mural > .solto { display: none; }
}
</style>