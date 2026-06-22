<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>领导介绍</h1>
        <p>领航文博 · 守护传承</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/museum/overview">走进博物院</router-link>
        <span>/</span>
        <span class="cur">领导介绍</span>
      </div>

      <div class="intro-text">
        <p>福建博物院领导班子全面主持博物院日常管理、业务发展与文化建设工作。团队深耕文博领域多年，始终坚持"保护为主、抢救第一、合理利用、加强管理"的文物工作方针，致力于传承、弘扬福建优秀历史文化，推动博物院事业持续健康发展。</p>
      </div>

      <div class="leader-grid">
        <div class="leader-card" v-for="(item, idx) in leaderList" :key="idx">
          <div class="leader-avatar">
            <img :src="item.avatar" :alt="item.name">
          </div>
          <h3>{{ item.name }}</h3>
          <p class="leader-title">{{ item.title }}</p>
          <p class="leader-desc">{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">领导班子建设</h3>
        <p>院领导班子成员均具有文博、历史、管理等专业背景，在博物馆管理、文物研究、展览策划、公众服务等领域具有丰富经验。班子坚持民主集中制原则，重大事项集体决策，确保博物院各项工作科学、规范、高效运行。</p>
        <p>近年来，在领导班子带领下，福建博物院在展览创新、社教推广、数字化建设、学术研究等方面取得显著成绩，先后获得"全国最具创新力博物馆"等多项荣誉，社会影响力不断提升。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const leaderList = ref([
  { avatar: '/images/leader1.jpg', name: '院长', title: '全面主持博物院工作', desc: '负责全院发展战略、重大决策及对外交流合作，统筹文物保护、学术研究、展览展示等核心业务。' },
  { avatar: '/images/leader2.jpg', name: '副院长（业务）', title: '分管业务工作', desc: '协助院长分管典藏部、陈列部、考古部、文物保护中心，推进藏品管理与展览学术工作。' },
  { avatar: '/images/leader3.jpg', name: '副院长（行政）', title: '分管行政工作', desc: '协助院长分管办公室、宣教部、安全保卫部、信息中心，保障院务运行与公共服务。' }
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

.intro-text { margin-bottom: 40px; }
.intro-text p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

.leader-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px;
  margin-bottom: 50px;
}
.leader-card {
  background: #fff; border-radius: 8px; padding: 35px 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: transform 0.3s;
}
.leader-card:hover { transform: translateY(-5px); }
.leader-avatar {
  width: 120px; height: 120px; margin: 0 auto 20px;
  border-radius: 50%; overflow: hidden;
  border: 3px solid #d4b87a;
}
.leader-avatar img { width: 100%; height: 100%; object-fit: cover; }
.leader-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 8px; }
.leader-title { font-size: 15px; color: #d4b87a; margin-bottom: 15px; }
.leader-desc { font-size: 14px; line-height: 1.8; color: #666; }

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
  .leader-grid { grid-template-columns: 1fr; }
}
</style>
