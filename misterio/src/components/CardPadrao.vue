<script setup>
import clipImg from '@/assets/img/clip.png'
import cardImg from '@/assets/img/card.png'

defineProps({
  comClip: {
    type: Boolean,
    default: false
  },
  titulo: {
    type: String,
    default: ''
  }
})
</script>

<template>

</template>

<style scoped>
.card {
  position: relative;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: center;
  padding: 1.5rem;
  box-sizing: border-box;
  color: #f3f4f6;
}

.clip {
  position: absolute;
  top: -16px;
  left: 16px;
  width: 30px;
  height: auto;
  pointer-events: none;
}

.card-titulo {
  margin: 0 0 0.75rem;
  font-size: 1.15rem;
}

.card-conteudo {
  position: relative;
}
</style>