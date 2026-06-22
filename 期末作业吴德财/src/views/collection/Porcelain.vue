<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>陶瓷器</h1>
        <p>瓷国风华 · 釉色千秋</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/collection">藏品鉴赏</router-link>
        <span>/</span>
        <span class="cur">陶瓷器</span>
      </div>

      <div class="intro-block">
        <p>福建是中国陶瓷的重要产地之一，德化白瓷、建窑黑釉瓷闻名世界。福建博物院藏有大量宋、元、明、清时期的陶瓷精品，是研究福建陶瓷史的重要资料。其中德化白瓷被誉为"中国白"，建窑兔毫盏为宋代斗茶极品，在中国陶瓷史上占有举足轻重的地位。</p>
      </div>

      <div class="category-grid">
        <div class="category-card" v-for="(item, idx) in categoryList" :key="idx">
          <h3>{{ item.name }}</h3>
          <p class="category-era">{{ item.era }}</p>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="highlight-section">
        <h3 class="section-title">馆藏精品</h3>
        <div class="highlight-grid">
          <div class="highlight-item" v-for="(item, idx) in highlights" :key="idx">
            <div class="highlight-img"><img :src="item.img" :alt="item.name"></div>
            <h4>{{ item.name }}</h4>
            <p class="highlight-era">{{ item.era }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const categoryList = ref([
  { name: '德化白瓷', era: '明清时期', desc: '釉色温润如玉，造型精美，被誉为"中国白"，是明清时期最受海外市场青睐的瓷器品种之一。' },
  { name: '建窑黑釉瓷', era: '宋代', desc: '以兔毫盏、油滴盏闻名，釉面纹路独特，为宋代斗茶首选器具，深受文人雅士推崇。' },
  { name: '青花瓷', era: '明清时期', desc: '青花发色浓艳，画工精细，既有景德镇精品，也有福建本地窑口特色产品。' },
  { name: '外销瓷', era: '宋至清代', desc: '福建是古代外销瓷重要产地，大量瓷器通过海上丝绸之路远销东南亚、欧洲等地。' }
])
const highlights = ref([
  { img: '/images/c1.jpg', name: '德化窑白瓷观音', era: '明代' },
  { img: '/images/c2.jpg', name: '建窑黑釉兔毫盏', era: '宋代' },
  { img: '/images/c3.jpg', name: '青花缠枝莲纹盘', era: '清代' },
  { img: '/images/c4.jpg', name: '青釉五管瓶', era: '宋代' }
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

.intro-block { margin-bottom: 40px; }
.intro-block p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

.category-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.category-card {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); border-left: 4px solid #d4b87a;
}
.category-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 6px; }
.category-era { font-size: 14px; color: #d4b87a; margin-bottom: 10px; }
.category-card p { font-size: 15px; line-height: 1.8; color: #555; }

.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.highlight-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
}
.highlight-item {
  background: #fff; border-radius: 8px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.highlight-img { height: 200px; overflow: hidden; }
.highlight-img img { width: 100%; height: 100%; object-fit: cover; }
.highlight-item h4 { font-size: 16px; color: #0a2463; padding: 12px 15px 4px; }
.highlight-era { font-size: 13px; color: #d4b87a; padding: 0 15px 12px; }

@media (max-width: 768px) {
  .category-grid { grid-template-columns: 1fr; }
  .highlight-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
