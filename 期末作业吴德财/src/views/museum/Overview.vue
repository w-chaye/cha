<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>博物院概况</h1>
        <p>八闽文脉 · 千年传承</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/museum/overview">走进博物院</router-link>
        <span>/</span>
        <span class="cur">博物院概况</span>
      </div>

      <div class="overview-section">
        <div class="intro-block">
          <div class="intro-img">
            <img src="/images/intro.jpg" alt="福建博物院全景">
          </div>
          <div class="intro-text">
            <h2>福建博物院</h2>
            <p>福建博物院坐落于福州市西湖之畔，是福建省规模最大、集文物保护、文物考古、历史、自然标本、艺术研究为一体的省级综合性博物馆。2008年入选首批国家一级博物馆，同时是全国爱国主义教育示范基地、全国青少年教育基地。</p>
            <p>博物院前身是1933年设立的福建省立科学馆，1953年正式成立福建省博物馆，2002年新馆落成并更名为福建博物院。新馆占地面积约6公顷，建筑面积3.6万平方米，整体建筑融合福建传统民居特色与现代建筑风格，庄重大气、古韵悠长。</p>
          </div>
        </div>
      </div>

      <div class="stats-section">
        <div class="stat-card" v-for="(item, idx) in stats" :key="idx">
          <div class="stat-num">{{ item.num }}</div>
          <div class="stat-label">{{ item.label }}</div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">馆藏资源</h3>
        <p>院内馆藏文物总数达28万余件，种类丰富，涵盖陶瓷器、青铜器、书画、玉器、漆器、金银器、民俗文物、革命文物、自然标本等数十个门类。其中一级文物500余件，上起远古先民遗物，下至近现代革命文物，完整勾勒出福建数千年的历史发展脉络。</p>
        <p>代表性馆藏包括：商周青铜大铙、明代德化窑白瓷观音、清代林则徐手札等珍贵文物，是研究福建地方历史与中华文明的重要实物资料。</p>
      </div>

      <div class="detail-section">
        <h3 class="section-title">展览与公共服务</h3>
        <p>博物院现有常设展厅7个，临时展厅3个，常年举办各类常设展览、临时特展、文化讲座、社教活动。以"福建古代文明之光""闽越王国""海上丝绸之路"等主题展览为核心，向广大观众讲述闽地历史、海洋文化、民俗风情与海上丝绸之路的传奇故事。</p>
        <p>同时，博物院积极推进数字化建设，上线线上展厅、文物数字库、云端讲解等功能，打破时空限制，让远在各地的观众也能足不出户欣赏馆藏珍品。</p>
      </div>

      <div class="detail-section">
        <h3 class="section-title">荣誉与使命</h3>
        <p>多年来，福建博物院先后获得"全国最具创新力博物馆""全国博物馆十大陈列展览精品奖"等国家级荣誉，始终坚守文物保护与文化传承的使命，让沉睡在库房中的文物"活起来"，让优秀的八闽传统文化走向大众、走向全国、走向世界，成为展示福建地域文明、弘扬中华优秀传统文化的重要阵地。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const stats = ref([
  { num: '28万+', label: '馆藏文物' },
  { num: '500+', label: '一级文物' },
  { num: '7个', label: '常设展厅' },
  { num: '3.6万㎡', label: '建筑面积' }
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

.intro-block { display: flex; gap: 40px; align-items: flex-start; margin-bottom: 50px; }
.intro-img { flex-shrink: 0; }
.intro-img img {
  width: 460px; height: 320px; object-fit: cover;
  border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}
.intro-text { flex: 1; }
.intro-text h2 { font-size: 28px; color: #0a2463; margin-bottom: 20px; }
.intro-text p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; margin-bottom: 16px; }

.stats-section {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.stat-card {
  background: #fff; border-radius: 8px; padding: 30px 20px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.stat-num { font-size: 36px; color: #0a2463; font-weight: bold; margin-bottom: 8px; }
.stat-label { font-size: 16px; color: #666; }

.detail-section {
  background: #fff; padding: 35px 40px; border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 20px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.detail-section p {
  font-size: 16px; line-height: 2; color: #444;
  text-indent: 2em; margin-bottom: 14px;
}

@media (max-width: 768px) {
  .intro-block { flex-direction: column; }
  .intro-img img { width: 100%; }
  .stats-section { grid-template-columns: repeat(2, 1fr); }
}
</style>
