<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>机构设置</h1>
        <p>分工协作 · 全面发展</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/museum/overview">走进博物院</router-link>
        <span>/</span>
        <span class="cur">机构设置</span>
      </div>

      <div class="intro-text">
        <p>福建博物院实行院长负责制，下设多个职能部门，分工协作，全面开展文物收藏、展览陈列、社会教育、考古研究等各项工作，共同推动文博事业高质量发展。</p>
      </div>

      <div class="dept-grid">
        <div class="dept-card" v-for="(item, idx) in deptList" :key="idx">
          <div class="dept-icon">{{ item.icon }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">科研与保障机构</h3>
        <div class="sub-list">
          <div class="sub-item" v-for="(item, idx) in subDeptList" :key="idx">
            <h4>{{ item.name }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const deptList = ref([
  { icon: '🏛', name: '办公室', desc: '负责全院行政事务、人事管理、财务管理、对外联络与综合协调工作。' },
  { icon: '🏺', name: '典藏部', desc: '负责文物征集、入藏、编目、库房管理及藏品保护修复工作。' },
  { icon: '🖼', name: '陈列部', desc: '负责常设展览与临时特展的策划、设计、布展及展陈更新工作。' },
  { icon: '📢', name: '宣教部', desc: '负责社会教育活动策划、讲解服务、志愿者管理及公众宣传推广。' },
  { icon: '🔬', name: '考古部', desc: '承担田野考古调查发掘、考古资料整理研究与考古报告编写工作。' },
  { icon: '🛡', name: '文物保护中心', desc: '开展各类文物修复、科技保护、材质分析与预防性保护研究。' },
  { icon: '🔒', name: '安全保卫部', desc: '负责院区安全巡查、消防管理、技防监控及突发事件应急处置。' },
  { icon: '💻', name: '信息中心', desc: '负责数字化建设、信息系统运维、线上展览及新媒体运营。' }
])
const subDeptList = ref([
  { name: '学术委员会', desc: '由院内资深研究员和特聘专家组成，负责学术规划审定、科研成果评审及学术咨询工作。' },
  { name: '文创发展部', desc: '负责博物馆文创产品开发、品牌运营及文化IP授权合作。' },
  { name: '后勤保障部', desc: '负责物业维修、设备运行、环境绿化及场馆基础设施维护管理。' }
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

.dept-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.dept-card {
  background: #fff; border-radius: 8px; padding: 30px 20px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  transition: transform 0.3s;
}
.dept-card:hover { transform: translateY(-5px); }
.dept-icon { font-size: 40px; margin-bottom: 15px; }
.dept-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 12px; }
.dept-card p { font-size: 14px; line-height: 1.8; color: #666; }

.detail-section {
  background: #fff; padding: 35px 40px; border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.sub-list { display: flex; flex-direction: column; gap: 20px; }
.sub-item {
  padding: 20px; background: #f8f9fa; border-radius: 6px;
  border-left: 3px solid #d4b87a;
}
.sub-item h4 { font-size: 17px; color: #0a2463; margin-bottom: 8px; }
.sub-item p { font-size: 15px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .dept-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
