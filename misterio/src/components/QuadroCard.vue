<template>
  <div class="quadro">
    <slot />
  </div>
</template>

<style scoped>
.quadro {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 24px 38px;
  background: url('@/assets/img/detalhes/card.png') center / 100% 100% no-repeat;
  color: #fff;
}
</style>