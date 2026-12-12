<script setup lang="ts">
import clipImg from '@/assets/img/clip.png'

defineProps<{
  comClip?: boolean // se você passar true, mostra o clipe no canto
  titulo?: string   // opcional, se quiser um cabeçalho padrão
}>()
</script>

<template>
    <img v-if="comClip" :src="clipImg" alt="" aria-hidden="true" class="clip" />

    <h3 v-if="titulo" class="card-titulo">{{ titulo }}</h3>

    <div class="card-conteudo">
      <!-- O conteúdo de cada view entra exatamente aqui -->
      <slot />
    </div>
</template>

<style scoped>

.clip {
  position: absolute;
  top: -18px;
  left: 16px;
  width: 32px;
  height: auto;
  pointer-events: none;
}

.card-titulo {
  margin-top: 0;
  margin-bottom: 12px;
  font-size: 1.2rem;
}
</style>