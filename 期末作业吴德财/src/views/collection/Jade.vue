<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>玉器</h1>
        <p>温润如玉 · 琢磨匠心</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/collection">藏品鉴赏</router-link>
        <span>/</span>
        <span class="cur">玉器</span>
      </div>

      <div class="intro-block">
        <p>福建博物院藏玉器以明清时期为主，涵盖礼器、佩饰、陈设器等多种类型。代表藏品包括明代玉带板、清代玉如意等，工艺精湛，具有很高的艺术与历史价值。玉器在中国传统文化中象征品德与祥瑞，福建馆藏玉器充分体现了古人对玉石文化的推崇与追求。</p>
      </div>

      <div class="type-cards">
        <div class="type-card" v-for="(item, idx) in typeList" :key="idx">
          <div class="type-icon">{{ item.icon }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="highlight-section">
        <h3 class="section-title">代表藏品</h3>
        <div class="highlight-list">
          <div class="highlight-item" v-for="(item, idx) in highlights" :key="idx">
            <div class="highlight-img"><img :src="item.img" :alt="item.name"></div>
            <div class="highlight-info">
              <h4>{{ item.name }}</h4>
              <p class="highlight-era">{{ item.era }}</p>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const typeList = ref([
  { icon: '📿', name: '佩饰玉', desc: '玉佩、玉璧、玉环等装饰用玉，做工精致，纹饰吉祥，体现了古人"君子比德于玉"的精神追求。' },
  { icon: '🏛', name: '礼器玉', desc: '玉琮、玉圭等祭祀礼仪用玉，是古代社会等级制度与礼制文化的重要载体。' },
  { icon: '🏯', name: '陈设玉', desc: '玉如意、玉山子、玉瓶等陈设用玉，造型雅致，为厅堂书斋增添文人气息。' }
])
const highlights = ref([
  { img: '/images/c5.jpg', name: '明代白玉带板', era: '明代', desc: '白玉质地温润，雕工细腻，为明代官员腰带装饰，等级象征。' },
  { img: '/images/c6.jpg', name: '清代翡翠如意', era: '清代', desc: '翡翠质地通透，如意造型寓意吉祥，为清代宫廷珍品。' }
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

.type-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.type-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.type-icon { font-size: 36px; margin-bottom: 12px; }
.type-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.type-card p { font-size: 14px; line-height: 1.8; color: #555; }

.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.highlight-list { display: flex; flex-direction: column; gap: 25px; }
.highlight-item {
  background: #fff; border-radius: 8px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
}
.highlight-img { width: 250px; flex-shrink: 0; }
.highlight-img img { width: 100%; height: 100%; object-fit: cover; }
.highlight-info { flex: 1; padding: 25px; }
.highlight-info h4 { font-size: 18px; color: #0a2463; margin-bottom: 6px; }
.highlight-era { font-size: 14px; color: #d4b87a; margin-bottom: 10px; }
.highlight-info p { font-size: 15px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .type-cards { grid-template-columns: 1fr; }
  .highlight-item { flex-direction: column; }
  .highlight-img { width: 100%; height: 200px; }
}
</style>
