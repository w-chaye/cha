<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>参观须知</h1>
        <p>文明参观 · 共护文物</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">参观须知</span>
      </div>

      <div class="rule-grid">
        <div class="rule-card" v-for="(item, idx) in ruleList" :key="idx">
          <div class="rule-icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <ul>
            <li v-for="(line, i) in item.rules" :key="i">{{ line }}</li>
          </ul>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">安全提示</h3>
        <p>为保障观众人身安全及文物安全，请自觉遵守场馆各项管理规定。如遇紧急情况，请听从现场工作人员指引，按指定路线有序疏散。博物院设有完善的消防及安保系统，定期进行安全演练，确保参观环境安全有序。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const ruleList = ref([
  {
    icon: '🚫', title: '禁止携带',
    rules: ['食品、饮料（矿泉水除外）', '易燃易爆等危险品', '宠物（导盲犬除外）', '大型行李及超规物品']
  },
  {
    icon: '📸', title: '拍照规范',
    rules: ['展厅内禁止使用闪光灯', '禁止使用补光灯及三脚架', '禁止使用无人机拍摄', '部分特殊展品禁止拍照']
  },
  {
    icon: '🤫', title: '文明参观',
    rules: ['请勿触摸文物及展柜', '展厅内请保持安静', '请勿奔跑追逐、大声喧哗', '衣冠不整者谢绝入馆']
  },
  {
    icon: '🎒', title: '安检寄存',
    rules: ['所有入馆人员须通过安检', '大件行李请至寄存处寄存', '贵重物品请随身携带', '离馆时记得取回寄存物品']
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

.rule-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px;
  margin-bottom: 40px;
}
.rule-card {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); transition: transform 0.3s;
}
.rule-card:hover { transform: translateY(-5px); }
.rule-icon { font-size: 36px; margin-bottom: 12px; }
.rule-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 15px; }
.rule-card ul { list-style: none; padding: 0; margin: 0; }
.rule-card li {
  font-size: 15px; line-height: 2; color: #555;
  padding-left: 20px; position: relative;
}
.rule-card li::before {
  content: ''; position: absolute; left: 0; top: 12px;
  width: 8px; height: 8px; border-radius: 50%; background: #d4b87a;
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

@media (max-width: 768px) {
  .rule-grid { grid-template-columns: 1fr; }
}
</style>
