<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>绘画</h1>
        <p>丹青传世 · 墨韵流芳</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/collection">藏品鉴赏</router-link>
        <span>/</span>
        <span class="cur">绘画</span>
      </div>

      <div class="intro-block">
        <p>馆藏历代绘画作品题材丰富，山水、花鸟、人物俱全。汇聚闽地书画名家佳作，是研究福建书画艺术发展的珍贵资料。其中以明清时期作品数量最多、质量最高，既有文人水墨写意，也有工笔重彩佳作，展现了福建书画艺术的多元风貌与深厚底蕴。</p>
      </div>

      <div class="genre-cards">
        <div class="genre-card" v-for="(item, idx) in genreList" :key="idx">
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">闽地画派</h3>
        <p>福建书画艺术源远流长，明清时期更是名家辈出。以黄道周、伊秉绶为代表的闽派书法家，以华嵒、上官周为代表的闽派画家，在中国书画史上留下了浓墨重彩的一笔。馆藏书画作品集中展示了闽派艺术的独特风格与艺术成就，是研究地方书画流派的重要实物资料。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const genreList = ref([
  { name: '山水画', desc: '以福建秀美山川为题材，描绘武夷、闽江等自然风光，笔墨苍润，意境深远。' },
  { name: '花鸟画', desc: '取材福建特有花木禽鸟，构图精巧，设色明丽，展现闽地丰富自然生态。' },
  { name: '人物画', desc: '涵盖道释、仕女、肖像等多种类型，线条流畅，神态生动，反映社会生活百态。' }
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

.genre-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 40px;
}
.genre-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.genre-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 12px; }
.genre-card p { font-size: 15px; line-height: 1.8; color: #555; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 20px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.detail-section p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }
</style>
