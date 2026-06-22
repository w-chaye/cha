<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>交流展览</h1>
        <p>文化互鉴 · 共享精彩</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">交流展览</span>
      </div>

      <div class="exchange-intro">
        <p>福建博物院积极推动馆际文化交流，交流展览包含"外展"和"引进展"两大板块。通过文物巡展形式，推动闽文化走出福建、走向全国乃至世界，同时引入各地精品文化展览，丰富本地观众的文化体验。</p>
      </div>

      <div class="section-header">
        <h2>外展巡礼</h2>
        <p>福建博物院馆藏精品走出去</p>
      </div>
      <div class="exchange-grid">
        <div class="exchange-card" v-for="(item, idx) in outExhibits" :key="idx">
          <div class="exchange-tag">外展</div>
          <h3>{{ item.name }}</h3>
          <p class="exchange-place">{{ item.place }}</p>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="section-header">
        <h2>引进展览</h2>
        <p>汇聚各地精品文化</p>
      </div>
      <div class="exchange-grid">
        <div class="exchange-card" v-for="(item, idx) in inExhibits" :key="idx">
          <div class="exchange-tag in">引进展</div>
          <h3>{{ item.name }}</h3>
          <p class="exchange-place">{{ item.place }}</p>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const outExhibits = ref([
  { name: '德化白瓷艺术展', place: '中国国家博物馆', desc: '精选馆藏德化白瓷60余件赴京展出，全面展示德化白瓷的千年传承与艺术魅力。' },
  { name: '海上丝路文物巡展', place: '广东省博物馆', desc: '百余件海丝相关文物赴粤巡展，展现福建在海上丝绸之路中的枢纽地位。' }
])
const inExhibits = ref([
  { name: '三星堆青铜文明特展', place: '四川广汉三星堆博物馆', desc: '来自三星堆的青铜面具、神树等珍贵文物首次入闽展出，揭开古蜀文明神秘面纱。' },
  { name: '敦煌艺术数字展', place: '敦煌研究院', desc: '以数字化技术再现敦煌壁画与彩塑，让观众在福州即可感受千年石窟艺术之美。' }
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

.exchange-intro { margin-bottom: 40px; }
.exchange-intro p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

.section-header { margin-bottom: 25px; }
.section-header h2 { font-size: 24px; color: #0a2463; margin-bottom: 6px; }
.section-header p { font-size: 15px; color: #999; }

.exchange-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.exchange-card {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); position: relative;
}
.exchange-tag {
  display: inline-block; padding: 3px 12px; background: #0a2463;
  color: #fff; border-radius: 4px; font-size: 13px; margin-bottom: 12px;
}
.exchange-tag.in { background: #d4b87a; color: #0a2463; }
.exchange-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 8px; }
.exchange-place { font-size: 14px; color: #d4b87a; margin-bottom: 10px; }
.exchange-card p { font-size: 15px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .exchange-grid { grid-template-columns: 1fr; }
}
</style>
