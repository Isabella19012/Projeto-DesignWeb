<script setup>
import insta from '@/assets/img/redes_sociais/insta.png'
import tiktok from '@/assets/img/redes_sociais/tiktok.png'
import reddit from '@/assets/img/redes_sociais/reddit.png'
</script>

<template>
  <div class="rodape">
    <div class="faixa"></div>
    <footer class="footer">
      <nav class="redes">
        <a href="https://instagram.com" target="_blank" rel="noopener" class="rede">
          <img :src="insta" alt="Instagram" />
        </a>

        <a href="https://tiktok.com" target="_blank" rel="noopener" class="rede">
          <img :src="tiktok" alt="TikTok" />
        </a>

        <a href="https://reddit.com" target="_blank" rel="noopener" class="rede">
          <img :src="reddit" alt="Reddit" />
        </a>
      </nav>
    </footer>
  </div>
</template>

<style scoped>
.rodape {
  width: 100%;
  margin-top: auto;
}

.faixa {
  height: 36px;
  width: 100%;
  background-color: #938D80;
  border-bottom: 2px solid rgba(255, 255, 255, 0.15);
  box-sizing: border-box;
}

.footer {
  width: 100%;
  background-color: #3b4852;
  padding: 1.2rem 2rem;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
}

.redes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 900px;
  gap: 1.5rem 2rem;
}

.rede {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: #f3f4f6;
  text-decoration: none;
  font-family: "Comic Sans MS", "Comic Sans", cursive;
  font-size: 1rem;
  opacity: 0.9;
  transition: opacity 0.2s, transform 0.15s;
}

.rede:hover {
  opacity: 1;
  transform: translateY(-1px);
}

.rede img {
  height: 28px;
  width: auto;
  max-width: none;
  display: block;
}
</style>