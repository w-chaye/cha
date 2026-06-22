<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>精品展品</h1>
        <p>国宝荟萃 · 珍品云集</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">精品展品</span>
      </div>

      <div class="exhibit-grid">
        <div class="exhibit-card" v-for="(item, idx) in exhibitList" :key="idx">
          <div class="exhibit-img">
            <img :src="item.img" :alt="item.name">
          </div>
          <div class="exhibit-info">
            <h3>{{ item.name }}</h3>
            <p class="exhibit-era">{{ item.era }}</p>
            <p class="exhibit-desc">{{ item.desc }}</p>
            <span class="exhibit-level">{{ item.level }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const exhibitList = ref([
  { img: '/images/c1.jpg', name: '青铜大铙', era: '商代', desc: '福建出土的最大青铜乐器，体量厚重，纹饰精美，是研究闽越地区商周青铜文化的重要实物。', level: '一级文物' },
  { img: '/images/c2.jpg', name: '德化窑白瓷观音', era: '明代', desc: '德化白瓷代表作，釉色温润如玉，造型端庄慈祥，被誉为"中国白"，享誉海内外。', level: '一级文物' },
  { img: '/images/c3.jpg', name: '林则徐手札', era: '清代', desc: '民族英雄林则徐亲笔书信，书法遒劲有力，内容涉及政务民生，具有重要的历史文献价值。', level: '一级文物' },
  { img: '/images/c4.jpg', name: '建窑黑釉兔毫盏', era: '宋代', desc: '宋代建窑名品，釉面呈现兔毫般细密纹路，为宋代斗茶专用器具，深受文人雅士喜爱。', level: '一级文物' },
  { img: '/images/c5.jpg', name: '鎏金铜蚕', era: '汉代', desc: '造型生动逼真，通体鎏金，是古代丝绸之路贸易繁荣的实物见证，极为珍贵。', level: '一级文物' },
  { img: '/images/c6.jpg', name: '青花瓷盘', era: '明代', desc: '景德镇青花瓷精品，青花发色浓艳，画工精细，是明代外销瓷的典型代表。', level: '二级文物' }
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

.exhibit-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
}
.exhibit-card {
  background: #fff; border-radius: 8px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); transition: transform 0.3s;
}
.exhibit-card:hover { transform: translateY(-5px); }
.exhibit-img { height: 220px; overflow: hidden; }
.exhibit-img img { width: 100%; height: 100%; object-fit: cover; }
.exhibit-info { padding: 20px; }
.exhibit-info h3 { font-size: 18px; color: #0a2463; margin-bottom: 6px; }
.exhibit-era { font-size: 14px; color: #d4b87a; margin-bottom: 10px; }
.exhibit-desc { font-size: 14px; line-height: 1.8; color: #555; margin-bottom: 12px; }
.exhibit-level {
  display: inline-block; padding: 3px 10px;
  background: #fff3e0; color: #e65100; border-radius: 4px;
  font-size: 12px; font-weight: bold;
}

@media (max-width: 768px) {
  .exhibit-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
