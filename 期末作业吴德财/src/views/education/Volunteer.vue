<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>志愿者招募</h1>
        <p>携手守护 · 文化瑰宝</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/education/activity">社会教育</router-link>
        <span>/</span>
        <span class="cur">志愿者招募</span>
      </div>

      <div class="intro-block">
        <p>福建博物院面向社会常年招募文博志愿者，岗位包含展厅引导、讲解辅助、活动协助等。只要您热爱历史文化、热心公益事业，均可报名参加，携手守护文化瑰宝，共同传播八闽文明。</p>
      </div>

      <div class="position-grid">
        <div class="position-card" v-for="(item, idx) in positionList" :key="idx">
          <div class="position-icon">{{ item.icon }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
          <div class="position-req">
            <span v-for="(req, i) in item.reqs" :key="i">{{ req }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">报名条件</h3>
        <div class="req-list">
          <div class="req-item"><span class="req-num">1</span><p>年龄18至65周岁，身体健康，能胜任志愿服务工作</p></div>
          <div class="req-item"><span class="req-num">2</span><p>热爱历史文化，具有较好的语言表达与沟通能力</p></div>
          <div class="req-item"><span class="req-num">3</span><p>每月至少服务2次（每次不少于3小时），持续服务不少于6个月</p></div>
          <div class="req-item"><span class="req-num">4</span><p>遵守博物院各项规章制度，服从岗位安排</p></div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">志愿者福利</h3>
        <p>培训提升：免费参加文博知识培训、讲解技能培训等；展览优先：优先参加新展开幕式及专场参观；荣誉认证：服务满一定时长颁发志愿者证书；交流活动：定期组织志愿者联谊、外出参观等交流活动。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const positionList = ref([
  { icon: '🎙', name: '讲解志愿者', desc: '为观众提供展厅讲解服务，讲解常设展和临时展览内容，传播历史文化知识。', reqs: ['口齿清晰', '热爱学习', '有亲和力'] },
  { icon: '👋', name: '引导志愿者', desc: '在展厅入口、服务台等位置引导观众参观，解答常见咨询，维护参观秩序。', reqs: ['热情耐心', '认真负责'] },
  { icon: '🎨', name: '活动志愿者', desc: '协助社教活动的策划与执行，包括手工体验、亲子课堂、讲座会务等工作。', reqs: ['动手能力强', '喜欢互动'] }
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

.position-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.position-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.position-icon { font-size: 40px; margin-bottom: 12px; }
.position-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.position-card p { font-size: 14px; line-height: 1.8; color: #555; margin-bottom: 12px; }
.position-req { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.position-req span {
  padding: 3px 10px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 12px;
}

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.req-list { display: flex; flex-direction: column; gap: 16px; }
.req-item { display: flex; align-items: flex-start; gap: 12px; }
.req-num {
  width: 28px; height: 28px; border-radius: 50%; background: #0a2463;
  color: #fff; display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: bold; flex-shrink: 0;
}
.req-item p { font-size: 16px; line-height: 1.8; color: #444; }
.detail-section p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

@media (max-width: 768px) {
  .position-grid { grid-template-columns: 1fr; }
}
</style>
