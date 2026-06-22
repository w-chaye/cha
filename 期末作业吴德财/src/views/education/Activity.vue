<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>教育活动</h1>
        <p>寓教于乐 · 文化传承</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/education/activity">社会教育</router-link>
        <span>/</span>
        <span class="cur">教育活动</span>
      </div>

      <div class="intro-block">
        <p>福建博物院常态化开展文物讲座、手工体验、文化沙龙等公益教育活动，面向全年龄段观众，普及历史文物知识，传播传统文化，让博物馆真正成为大众的"第二课堂"。</p>
      </div>

      <div class="activity-grid">
        <div class="activity-card" v-for="(item, idx) in activityList" :key="idx">
          <div class="activity-tag">{{ item.tag }}</div>
          <h3>{{ item.name }}</h3>
          <p class="activity-time">{{ item.time }}</p>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">近期活动安排</h3>
        <table class="schedule-table">
          <thead>
            <tr><th>活动名称</th><th>时间</th><th>地点</th><th>面向群体</th></tr>
          </thead>
          <tbody>
            <tr><td>闽越文化讲座</td><td>每周六 10:00</td><td>学术报告厅</td><td>成人</td></tr>
            <tr><td>陶瓷手作体验</td><td>每周日 14:30</td><td>青少年活动中心</td><td>亲子</td></tr>
            <tr><td>文博读书会</td><td>每月第一个周六</td><td>多功能厅</td><td>全年龄段</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const activityList = ref([
  { tag: '讲座', name: '文博讲堂', time: '每周六上午', desc: '邀请文博专家深度解读文物故事，从考古发现到历史背景，让听众全面了解展览内涵。' },
  { tag: '体验', name: '手工体验坊', time: '每周日下午', desc: '陶艺制作、拓片体验、古法装裱等动手项目，在实践中学知识，在体验中感受文化。' },
  { tag: '沙龙', name: '文化沙龙', time: '每月一期', desc: '围绕文物、历史、艺术等主题开展交流讨论，为文化爱好者搭建分享互动平台。' },
  { tag: '亲子', name: '亲子课堂', time: '节假日', desc: '家长与孩子共同参与的手工、游戏、探秘活动，增进亲子感情，培养文化兴趣。' }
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

.activity-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.activity-card {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.activity-tag {
  display: inline-block; padding: 3px 12px; background: #d4b87a;
  color: #0a2463; border-radius: 4px; font-size: 13px; font-weight: bold;
  margin-bottom: 12px;
}
.activity-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 8px; }
.activity-time { font-size: 14px; color: #d4b87a; margin-bottom: 10px; }
.activity-card p { font-size: 15px; line-height: 1.8; color: #555; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.schedule-table { width: 100%; border-collapse: collapse; }
.schedule-table th { background: #0a2463; color: #fff; padding: 12px 16px; text-align: left; font-size: 15px; }
.schedule-table td { padding: 12px 16px; border-bottom: 1px solid #eee; font-size: 15px; color: #444; }
.schedule-table tr:hover td { background: #f8f9fa; }

@media (max-width: 768px) {
  .activity-grid { grid-template-columns: 1fr; }
}
</style>
