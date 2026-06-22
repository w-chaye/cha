<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>青少年活动</h1>
        <p>童心探秘 · 快乐成长</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/education/activity">社会教育</router-link>
        <span>/</span>
        <span class="cur">青少年活动</span>
      </div>

      <div class="intro-block">
        <p>福建博物院开设小小讲解员、研学营、文物手工课等专属青少年文化活动，以寓教于乐的方式，让青少年了解家乡历史，传承传统文化。各类活动针对不同年龄段设计，注重互动参与，激发孩子的好奇心与创造力。</p>
      </div>

      <div class="program-grid">
        <div class="program-card" v-for="(item, idx) in programList" :key="idx">
          <div class="program-badge">{{ item.age }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
          <div class="program-info">
            <span>{{ item.time }}</span>
            <span>{{ item.place }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">报名须知</h3>
        <p>青少年活动采取线上报名方式，关注"福建博物院"官方微信公众号，在"社教活动"栏目选择相应活动报名。名额有限，先到先得。活动期间须有家长陪同，请提前15分钟到场签到。咨询电话：0591-83757670。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const programList = ref([
  { age: '6-10岁', name: '小小讲解员', desc: '通过专业培训，让孩子学会用生动语言讲解文物故事，锻炼表达能力，增强文化自信。结业后可获得"小小讲解员"证书。', time: '寒暑假', place: '青少年活动中心' },
  { age: '8-14岁', name: '文博研学营', desc: '以展厅为课堂，以文物为教材，开展主题研学活动。通过观察、讨论、动手实践，深入了解历史文化知识。', time: '每月一期', place: '各展厅' },
  { age: '6-12岁', name: '文物手工课', desc: '陶艺制作、拓片体验、书画临摹等手工活动，让孩子在动手过程中感受传统工艺的魅力，培养艺术审美。', time: '每周日', place: '手工教室' },
  { age: '10-16岁', name: '考古探索营', desc: '模拟考古发掘，学习文物修复基础知识，体验考古工作的严谨与乐趣，培养科学探究精神。', time: '暑期专场', place: '考古体验区' }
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

.program-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.program-card {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); position: relative;
}
.program-badge {
  display: inline-block; padding: 3px 12px; background: #d4b87a;
  color: #0a2463; border-radius: 4px; font-size: 13px; font-weight: bold;
  margin-bottom: 12px;
}
.program-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 10px; }
.program-card p { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 12px; }
.program-info { display: flex; gap: 15px; }
.program-info span {
  font-size: 13px; color: #999; padding: 4px 10px;
  background: #f8f9fa; border-radius: 4px;
}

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
