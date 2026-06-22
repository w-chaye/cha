<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>铜器金银器</h1>
        <p>铸金琢银 · 匠心千年</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/collection">藏品鉴赏</router-link>
        <span>/</span>
        <span class="cur">铜器金银器</span>
      </div>

      <div class="intro-block">
        <p>馆藏铜器涵盖礼器、兵器、生活用具，上至商周，下至明清。其中商周青铜大铙、汉代铜鼓等为代表藏品，是研究福建古代金属冶炼技术与礼制文化的珍贵实物。金银器工艺精巧，造型典雅，充分展现古代金属锻造技艺的高超水平。</p>
      </div>

      <div class="detail-section">
        <h3 class="section-title">铜器</h3>
        <p>福建出土的青铜器以商周时期为主，包括大铙、铜鼎、铜矛、铜剑等，既有中原风格的礼器，也有浓郁地方特色的器物，反映了闽越先民与中原文化的交流融合。其中青铜大铙为福建迄今出土最大的青铜乐器，体量厚重，纹饰精美，堪称镇馆之宝。</p>
      </div>

      <div class="detail-section">
        <h3 class="section-title">金银器</h3>
        <p>馆藏金银器以宋至清代为主，包括金簪、银杯、鎏金器物等，造型优美，工艺精湛。其中鎏金铜蚕为汉代精品，通体鎏金，造型生动，是古代丝绸之路贸易繁荣的实物见证。明清金银首饰纹饰繁缛、做工精细，展示了古代金银加工的巅峰技艺。</p>
      </div>

      <div class="highlight-section">
        <h3 class="section-title">代表藏品</h3>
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
const highlights = ref([
  { img: '/images/c1.jpg', name: '青铜大铙', era: '商代' },
  { img: '/images/c2.jpg', name: '鎏金铜蚕', era: '汉代' },
  { img: '/images/c3.jpg', name: '金银错铜壶', era: '战国' },
  { img: '/images/c4.jpg', name: '掐丝珐琅花瓶', era: '清代' }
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

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 20px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.detail-section p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; margin-bottom: 14px; }

.highlight-section { margin-bottom: 30px; }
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
  .highlight-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
