<script setup>
import insta from '@/assets/img/insta.png'
import tiktok from '@/assets/img/tiktok.png'
import reddit from '@/assets/img/reddit.png'
</script>

<template>
  <footer class="footer">
    <div class="footer-redes">
      <!-- Instagram -->
      <a href="https://instagram.com" target="_blank" rel="noopener">
        <img :src="insta" alt="Instagram" />
      </a>

      <!-- TikTok -->
      <a href="https://tiktok.com" target="_blank" rel="noopener">
        <img :src="tiktok" alt="TikTok" />
      </a>

      <!-- Reddit -->
      <a href="https://reddit.com" target="_blank" rel="noopener">
        <img :src="reddit" alt="Reddit" />
      </a>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  width: 100%;
  background-color: #4f687d;
  padding: 1.5rem 2rem;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
}

.footer-redes {
  display: flex;
  align-items: center;
  gap: 9rem;
}

.footer-redes a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0.85;
  transition: opacity 0.2s;
}

.footer-redes a:hover {
  opacity: 1;
}

.footer-redes img {
  height: 28px;
  width: auto;
  max-width: none;
  display: block;
}
</style>