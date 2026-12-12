<script setup lang="ts">
import assobioImg from '@/assets/img/detalhes/assobio.png'
import estrelaRabiscadaImg from '@/assets/img/detalhes/estrela_rabisco.png'
import felizImg from '@/assets/img/detalhes/feliz.png'
import luaImg from '@/assets/img/detalhes/lua.png'
import seriaImg from '@/assets/img/detalhes/seria.png'
import starImg from '@/assets/img/detalhes/star.png'
</script>

<template>
  <section class="home-cenario">
    <!-- Conteúdo principal da Home -->
    <div class="conteudo-home">
      <!-- Seus cards, textos e quadros aqui -->
    </div>

    <!-- Detalhes decorativos soltos -->
    <img :src="luaImg" alt="" aria-hidden="true" class="detalhe detalhe-lua" />
    <img :src="starImg" alt="" aria-hidden="true" class="detalhe detalhe-star" />
    <img :src="estrelaRabiscadaImg" alt="" aria-hidden="true" class="detalhe detalhe-estrela-rabisco" />
    <img :src="felizImg" alt="" aria-hidden="true" class="detalhe detalhe-feliz" />
    <img :src="seriaImg" alt="" aria-hidden="true" class="detalhe detalhe-seria" />
    <img :src="assobioImg" alt="" aria-hidden="true" class="detalhe detalhe-assobio" />
    <img :src="luaImg" alt="" aria-hidden="true" class="detalhe" style="top: 7%; left: 18%; width: 24px;" />
    <img :src="luaImg" alt="" aria-hidden="true" class="detalhe" style="top: 64%; right: 8%; width: 30px; transform: rotate(-18deg);" />

    <img :src="starImg" alt="" aria-hidden="true" class="detalhe" style="top: 15%; right: 28%; width: 18px;" />
    <img :src="starImg" alt="" aria-hidden="true" class="detalhe" style="top: 48%; left: 45%; width: 22px;" />
    <img :src="starImg" alt="" aria-hidden="true" class="detalhe" style="bottom: 22%; left: 14%; width: 20px;" />

    <img :src="estrelaRabiscadaImg" alt="" aria-hidden="true" class="detalhe" style="top: 28%; left: 8%; width: 32px;" />
    <img :src="estrelaRabiscadaImg" alt="" aria-hidden="true" class="detalhe" style="bottom: 12%; right: 24%; width: 28px; transform: rotate(15deg);" />
  </section>
</template>

<style scoped>

.home-cenario {
  position: relative;
  min-height: 100vh;
  overflow: hidden; /* evita barra de rolagem horizontal se algum detalhe encostar na borda */
}

.conteudo-home {
  position: relative;
  z-index: 2; /* fica acima dos detalhes se houver sobreposição */
}

.detalhe {
  position: absolute;
  z-index: 1;
  height: auto;
  pointer-events: none; /* n atrapalha clique ou seleção de texto */
  user-select: none;
}

/* Exemplos de posicionamento com % para acompanhar melhor diferentes larguras */
.detalhe-lua {
  top: 8%;
  right: 14%;
  width: 28px;
}

.detalhe-star {
  top: 24%;
  left: 36%;
  width: 22px;
}

.detalhe-estrela-rabisco {
  top: 42%;
  left: 6%;
  width: 34px;
}

.detalhe-feliz {
  top: 31%;
  right: 9%;
  width: 44px;
}

.detalhe-seria {
  top: 56%;
  right: 26%;
  width: 36px;
}

.detalhe-assobio {
  bottom: 14%;
  right: 11%;
  width: 48px;
}

@media (max-width: 768px) {
  .detalhe {
    transform: scale(0.75);
  }
}</style>