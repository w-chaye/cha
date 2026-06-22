<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>导览服务</h1>
        <p>专业讲解 · 深度体验</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">导览服务</span>
      </div>

      <div class="guide-cards">
        <div class="guide-card" v-for="(item, idx) in guideList" :key="idx">
          <div class="guide-icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
          <div class="guide-info">
            <span v-for="(info, i) in item.info" :key="i">{{ info }}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">讲解场次安排</h3>
        <table class="schedule-table">
          <thead>
            <tr>
              <th>场次</th>
              <th>时间</th>
              <th>语言</th>
              <th>集合地点</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>上午场</td>
              <td>10:00</td>
              <td>中文</td>
              <td>一楼服务台</td>
            </tr>
            <tr>
              <td>下午场</td>
              <td>14:30</td>
              <td>中文</td>
              <td>一楼服务台</td>
            </tr>
            <tr>
              <td>周末加场</td>
              <td>09:30 / 15:00</td>
              <td>中文/英文</td>
              <td>一楼服务台</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="detail-section">
        <h3 class="section-title">温馨提示</h3>
        <p>免费讲解无需预约，按时到集合地点即可参加。团体专属讲解需提前3个工作日电话预约，预约电话：0591-83757670。自助讲解器租赁费用20元/台，押金200元，归还时退还。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const guideList = ref([
  {
    icon: '🎙', title: '人工讲解',
    desc: '每日定时提供免费讲解服务，由专业讲解员带领观众深入了解展品背后的历史文化故事，让参观更有收获。',
    info: ['免费', '约60分钟', '每场限30人']
  },
  {
    icon: '📱', title: '扫码语音导览',
    desc: '展厅内设有二维码标识，观众使用手机扫码即可收听对应展品的语音讲解，支持中英双语，自由掌控参观节奏。',
    info: ['免费', '中英双语', '随扫随听']
  },
  {
    icon: '🎧', title: '自助讲解器',
    desc: '在一楼服务台可租赁自助电子讲解器，覆盖全部常设展厅，语音清晰、内容详实，适合深度观展需求。',
    info: ['20元/台', '押金200元', '全覆盖']
  }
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

.guide-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.guide-card {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a; transition: transform 0.3s;
}
.guide-card:hover { transform: translateY(-5px); }
.guide-icon { font-size: 40px; margin-bottom: 15px; }
.guide-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 12px; }
.guide-card p { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 15px; }
.guide-info { display: flex; flex-wrap: wrap; gap: 8px; }
.guide-info span {
  padding: 4px 12px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 13px;
}

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.schedule-table {
  width: 100%; border-collapse: collapse;
}
.schedule-table th {
  background: #0a2463; color: #fff; padding: 12px 16px;
  text-align: left; font-size: 15px;
}
.schedule-table td {
  padding: 12px 16px; border-bottom: 1px solid #eee; font-size: 15px; color: #444;
}
.schedule-table tr:hover td { background: #f8f9fa; }
.detail-section p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

@media (max-width: 768px) {
  .guide-cards { grid-template-columns: 1fr; }
}
</style>
