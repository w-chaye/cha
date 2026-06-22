<template>
  <div class="exhibit-page">
    <div class="container">
      <h2 class="page-title">常设展览</h2>
      <p class="page-desc">赏千年文物，品闽韵风华</p>

      <div class="exhibit-grid">
        <div class="exhibit-card" v-for="(item, idx) in exhibitList" :key="idx">
          <img :src="item.src" alt="展品">
          <div class="card-name">{{ item.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const exhibitList = ref([])
for (let i = 1; i <= 21; i++) {
  exhibitList.value.push({
    src: `/images/c${i}.jpg`,
    name: `珍贵展品 ${i}号`
  })
}
</script>

<style scoped>
.exhibit-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 35px;
  padding-bottom: 80px;
}
.exhibit-card {
  background: #fff;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;
}
.exhibit-card:hover {
  transform: translateY(-8px);
}
.exhibit-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}
.card-name {
  padding: 18px;
  text-align: center;
  font-size: 16px;
  color: #0a2463;
}
</style>