<script setup lang="ts">
const laranja = '#ff9500', roxo = '#9b2dff', rosa = '#ff1f4f', azul = '#1fc4ff', verde = '#4cff1f', branco = '#ddd'

// [símbolo, esquerda %, topo %, cor]: perto de um card usa a cor dele
const enfeites: [string, number, number, string][] = [
  ['★', 30, 5, laranja], ['★', 32, 11, laranja], ['★', 2, 22, laranja], ['★', 28, 24, laranja],
  ['★', 66, 7, roxo], ['☾', 65, 11, roxo], ['★', 72, 37, roxo], ['☾', 96, 27, roxo],
  ['★', 23, 43, rosa], ['☾', 36, 80, azul], ['★', 92, 60, verde],
  ['★', 93, 2, branco], ['☾', 47, 18, branco], ['★', 6, 46, branco], ['★', 80, 47, branco],
  ['☾', 50, 74, branco], ['★', 95, 93, branco], ['★', 48, 94, branco],
]
</script>

<template>
  <main class="existencia">
    <div class="mural">
      <span v-for="([simbolo, x, y, cor], i) in enfeites" :key="i" class="enfeite" aria-hidden="true"
        :style="{ left: x + '%', top: y + '%', color: cor }">{{ simbolo }}</span>

      <section class="nota somos">
        <h2>O que somos?</h2>
        <p>O D.E.M. é um arquivo investigativo e espaço de debate dedicado a reunir casos sem resposta
          simples, registros curiosos e teorias bem fundamentadas. Foi feito para quem gosta de ir além
          da manchete, comparar versões e analisar pistas com calma.</p>
      </section>

      <section class="nota porque">
        <h2>Por que existimos?</h2>
        <p>O projeto nasceu da vontade de ter um lugar organizado para guardar e discutir mistérios que
          costumavam se perder em vídeos curtos, comentários soltos ou boatos sem origem. O primeiro
          passo foi catalogar dossiês com data, local e fontes; com o tempo, o acervo cresceu e ganhou
          os Relatos para que outras pessoas também pudessem revisar detalhes e apontar o que ainda não
          encaixava.</p>
      </section>

      <section class="nota diferenciais">
        <h2>Diferenciais na prática</h2>
        <ul>
          <li>Separação clara: cada caso distingue o que está documentado, o que é relato de testemunha e o que é hipótese.</li>
          <li>Arquivo organizado: dossiês estruturados com linha do tempo, locais e referências para você não precisar caçar informação em vários lugares.</li>
          <li>Revisão aberta: quando surge uma pista nova ou um dado errado é apontado nos Relatos, o registro é atualizado, sem varrer correções para debaixo do tapete.</li>
        </ul>
      </section>

      <section class="nota missao">
        <h2>Missão, visão e valores</h2>
        <ul>
          <li>Missão: organizar evidências e relatos para facilitar a análise crítica de mistérios.</li>
          <li>Visão: ser um ponto de referência confiável para quem investiga por curiosidade e gosta de profundidade.</li>
          <li>Valores: transparência nas fontes, respeito a quem relata e honestidade para admitir quando algo continua sem resposta.</li>
        </ul>
      </section>

      <section class="nota galera">
        <h2>Nossa galera</h2>
        <p>Por trás do D.E.M. está uma curadoria independente que pesquisa registros antigos, cruza
          notícias e modera os debates da comunidade. Os bastidores envolvem menos “lendas urbanas” e
          mais leitura, checagem de datas, comparação de versões e organização de fichas de caso antes
          de cada publicação, um trabalho bem entediente por sinal, mas quando vemos os resultados, isso nos deixa impolgados.</p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.existencia { padding: 2rem 1rem; overflow: hidden; }
.mural { position: relative; container-type: inline-size; max-width: 1100px; aspect-ratio: 1100 / 1180; margin: 0 auto; }

.nota {
  position: absolute;
  isolation: isolate;
  box-sizing: border-box;
  padding: 1.4cqw 1.6cqw 2cqw;
  color: #ffffff;
  font-size: 1.3cqw;
  line-height: 1.35;
  transform: rotate(var(--giro));
}
/* cor do card e papel branco atrás */
.nota::before, .nota::after { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--cor); }
.nota::before { z-index: -2; background: #f2f2f2; transform: translate(var(--x, 0), var(--y, 0)) rotate(var(--papel)); }

h2 { margin: 0 0 1cqw; color: #fff; font-size: 1.75cqw; font-weight: normal; }
p { margin: 0; padding-left: 1.5cqw; }
ul { margin: 0; padding-left: 3cqw; }

.somos { left: 3.5%; top: 4%; width: 25%; min-height: 20cqw; --cor: #ff9500; --giro: 0deg; --papel: 6deg; --x: -6%; }
.porque { left: 69%; top: 8.5%; width: 25%; min-height: 24cqw; --cor: #9b2dff; --giro: -4deg; --papel: -5deg; --x: -5%; --y: -5%; color: #fff; }
.diferenciais { left: 27%; top: 37%; width: 36%; min-height: 24cqw; --cor: #ff1f4f; --giro: 6deg; --papel: 0deg; --x: 8%; --y: 6%; }
.missao { left: 5.5%; top: 70%; width: 28%; min-height: 25cqw; --cor: #1fc4ff; --giro: 6deg; --papel: 0deg; --x: 10%; --y: -4%; }
.galera { left: 65%; top: 65%; width: 28%; min-height: 22cqw; --cor: #4cff1f; --giro: 6deg; --papel: -14deg; --x: 3%; }

.enfeite { position: absolute; font-size: 1.8cqw; }

/* celular: um card embaixo do outro */
@media (max-width: 800px) {
  .mural { aspect-ratio: auto; display: grid; gap: 32px; padding: 0 12px; }
  .nota { position: relative; inset: auto; width: auto; min-height: 0; padding: 16px; font-size: 1.1rem; --giro: 0deg; --papel: 2deg; --x: 0; --y: 0; }
  h2 { font-size: 1.4rem; }
  .enfeite { display: none; }
}
</style>