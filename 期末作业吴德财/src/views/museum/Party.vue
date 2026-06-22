<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>党建阵地</h1>
        <p>党建引领 · 文化润心</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/museum/overview">走进博物院</router-link>
        <span>/</span>
        <span class="cur">党建阵地</span>
      </div>

      <div class="intro-text">
        <p>福建博物院坚持以习近平新时代中国特色社会主义思想为指导，深入贯彻落实新时代党的建设总要求，坚持党建引领文博事业发展，常态化开展主题学习、红色教育、志愿服务等活动，以党建促业务，以文化润人心，践行文博工作者使命担当。</p>
      </div>

      <div class="party-grid">
        <div class="party-card" v-for="(item, idx) in partyList" :key="idx">
          <div class="party-tag">{{ item.tag }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">主题教育成果</h3>
        <p>近年来，院党组织深入扎实开展"不忘初心、牢记使命"主题教育、党史学习教育等活动，将理论学习与业务实践紧密结合。全院党员干部在文物保护、展览策划、社会服务等工作中发挥先锋模范作用，涌现出一批优秀共产党员和先进工作者。</p>
        <p>院党委获评"先进基层党组织"荣誉称号，党建工作经验多次在全省文博系统交流推广。</p>
      </div>

      <div class="detail-section">
        <h3 class="section-title">红色文化传承</h3>
        <p>作为全国爱国主义教育示范基地，福建博物院充分发挥红色文化资源优势，策划推出"八闽丰碑——福建革命文物展""红色记忆——闽西革命史"等专题展览，以文物讲述革命故事，以展览传承红色基因。</p>
        <p>每年组织党员干部赴古田会议旧址、福建省苏维埃政府旧址等红色教育基地开展现场教学，增强党性修养，坚定理想信念。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const partyList = ref([
  { tag: '学习', title: '理论武装', desc: '严格落实"三会一课"制度，常态化开展政治理论学习、专题研讨、读书分享，筑牢思想根基。' },
  { tag: '教育', title: '红色教育', desc: '组织赴革命旧址开展现场教学，以红色文化滋养初心，增强党员干部使命担当。' },
  { tag: '服务', title: '志愿服务', desc: '组建党员志愿服务队，深入社区、学校开展文物知识宣讲、公益讲解等志愿服务活动。' },
  { tag: '共建', title: '支部共建', desc: '与社区、高校、企业党支部开展结对共建，资源共享、优势互补，拓展党建覆盖面。' }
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

.party-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.party-card {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  position: relative; overflow: hidden;
  transition: transform 0.3s;
}
.party-card:hover { transform: translateY(-5px); }
.party-tag {
  display: inline-block; padding: 4px 14px;
  background: #d4b87a; color: #0a2463; border-radius: 4px;
  font-size: 13px; font-weight: bold; margin-bottom: 15px;
}
.party-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 12px; }
.party-card p { font-size: 15px; line-height: 1.8; color: #555; }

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
</style>
