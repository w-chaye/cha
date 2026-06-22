<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>往期回顾</h1>
        <p>精彩再现 · 经典重温</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">往期回顾</span>
      </div>

      <div class="history-timeline">
        <div class="timeline-item" v-for="(item, idx) in historyList" :key="idx">
          <div class="timeline-year">{{ item.year }}</div>
          <div class="timeline-card">
            <h3>{{ item.name }}</h3>
            <p class="timeline-date">展期：{{ item.date }}</p>
            <p>{{ item.desc }}</p>
            <div class="timeline-stats">
              <span>展品：{{ item.count }}件</span>
              <span>参观人次：{{ item.visitors }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const historyList = ref([
  { year: '2025', name: '闽江潮——福建近现代美术作品展', date: '2025.03 — 2025.09', desc: '汇聚福建省内近现代名家画作百余幅，涵盖国画、油画、水彩等多种形式，展现闽地百年美术发展脉络。', count: '120+', visitors: '18万' },
  { year: '2024', name: '瓷路万里——福建古代外销瓷特展', date: '2024.05 — 2024.11', desc: '展出宋至清代外销瓷精品，还原福建瓷器远销海外的辉煌历史，深度解读闽瓷与世界文化的交融。', count: '200+', visitors: '25万' },
  { year: '2024', name: '两岸同源——闽台民俗文化展', date: '2024.01 — 2024.06', desc: '汇集闽台两地民俗文物，从信仰、节庆、饮食、工艺等方面展现两岸同根同源的文化纽带。', count: '150+', visitors: '20万' },
  { year: '2023', name: '古韵新声——福建非遗活态展', date: '2023.06 — 2023.12', desc: '以活态展演形式呈现福建非遗项目，现场展示脱胎漆器、寿山石雕、闽南木偶等传统技艺。', count: '80+', visitors: '15万' }
])
</script>

<style scoped>
.page { background: #f8f9fa; }
.page-banner {
  width: 100%; height: 260px;
  background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 100%);
  display: flex; align-items: center; justify-content: center;
}
.banner-overlay { text-align: center; color: #fff; }
.banner-overlay h1 { font-size: 42px; margin-bottom: 10px; letter-spacing: 6px; }
.banner-overlay p { font-size: 18px; opacity: 0.85; letter-spacing: 3px; }

.breadcrumb { margin: 20px 0; font-size: 14px; color: #666; }
.breadcrumb a { color: #0a2463; text-decoration: none; }
.breadcrumb span { margin: 0 6px; color: #999; }
.cur { color: #333; }

.history-timeline { position: relative; padding-left: 60px; }
.history-timeline::before {
  content: ''; position: absolute; left: 25px; top: 0;
  width: 2px; height: 100%; background: #d4b87a;
}
.timeline-item { position: relative; margin-bottom: 30px; }
.timeline-item::before {
  content: ''; position: absolute; left: -43px; top: 10px;
  width: 14px; height: 14px; border-radius: 50%;
  background: #0a2463; border: 3px solid #d4b87a;
}
.timeline-year {
  font-size: 22px; color: #d4b87a; font-weight: bold;
  margin-bottom: 8px;
}
.timeline-card {
  background: #fff; border-radius: 8px; padding: 25px 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.timeline-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 8px; }
.timeline-date { font-size: 14px; color: #d4b87a; margin-bottom: 12px; }
.timeline-card p { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 12px; }
.timeline-stats { display: flex; gap: 20px; }
.timeline-stats span {
  font-size: 14px; color: #999; padding: 4px 12px;
  background: #f8f9fa; border-radius: 4px;
}
</style>
