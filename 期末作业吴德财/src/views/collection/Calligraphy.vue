<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>书法</h1>
        <p>笔墨精妙 · 翰墨流光</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/collection">藏品鉴赏</router-link>
        <span>/</span>
        <span class="cur">书法</span>
      </div>

      <div class="intro-block">
        <p>书法藏品包含篆、隶、楷、行、草各类书体，跨越多个朝代。笔墨精妙，风格各异，承载中华传统书法文化精髓。福建书法名家辈出，黄道周、伊秉绶等人的书法作品在馆藏中占有重要地位，其书风独树一帜，在中国书法史上影响深远。</p>
      </div>

      <div class="script-cards">
        <div class="script-card" v-for="(item, idx) in scriptList" :key="idx">
          <div class="script-sample">{{ item.sample }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">闽籍书法名家</h3>
        <div class="master-list">
          <div class="master-item" v-for="(item, idx) in masterList" :key="idx">
            <h4>{{ item.name }}<span class="master-era">{{ item.era }}</span></h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const scriptList = ref([
  { sample: '篆', name: '篆书', desc: '线条匀称圆转，古朴典雅，多见于碑额、印章，是研究古文字的重要资料。' },
  { sample: '隶', name: '隶书', desc: '横画舒展，波磔分明，结体扁方，兼具庙堂之气与书卷之风。' },
  { sample: '楷', name: '楷书', desc: '结构严谨，笔画规范，法度森严，是书法学习的基础书体。' },
  { sample: '行', name: '行书', desc: '行笔流畅，收放自如，兼具楷书之端正与草书之灵动，最为实用。' },
  { sample: '草', name: '草书', desc: '笔势纵横，气韵生动，虽简省笔画却法度不失，最具艺术表现力。' }
])
const masterList = ref([
  { name: '黄道周', era: '明末', desc: '书法刚健挺拔，气骨凛然，小楷精妙，行草纵横，为晚明书法大家。' },
  { name: '伊秉绶', era: '清代', desc: '隶书雄浑古拙，开创一代新风，与邓石如并称"南伊北邓"，影响深远。' }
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

.script-cards {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px;
  margin-bottom: 50px;
}
.script-card {
  background: #fff; border-radius: 8px; padding: 20px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.script-sample {
  font-size: 48px; color: #0a2463; margin-bottom: 10px;
  font-family: "楷体", KaiTi, serif;
}
.script-card h3 { font-size: 16px; color: #0a2463; margin-bottom: 8px; }
.script-card p { font-size: 13px; line-height: 1.8; color: #555; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.master-list { display: flex; flex-direction: column; gap: 20px; }
.master-item {
  padding: 20px; background: #f8f9fa; border-radius: 6px;
  border-left: 3px solid #d4b87a;
}
.master-item h4 { font-size: 17px; color: #0a2463; margin-bottom: 8px; }
.master-era { font-size: 14px; color: #d4b87a; margin-left: 10px; font-weight: normal; }
.master-item p { font-size: 15px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .script-cards { grid-template-columns: repeat(3, 1fr); }
}
</style>
