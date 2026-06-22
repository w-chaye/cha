<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>便民服务</h1>
        <p>贴心服务 · 温暖参观</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">便民服务</span>
      </div>

      <div class="service-grid">
        <div class="service-card" v-for="(item, idx) in serviceList" :key="idx">
          <div class="service-icon">{{ item.icon }}</div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.desc }}</p>
          <div class="service-tag">{{ item.tag }}</div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">服务位置</h3>
        <p>以上便民服务均设于展馆一楼大厅服务台及周边区域，如有任何需求可现场咨询工作人员，也可拨打服务热线：0591-83757670。我们竭诚为您提供温馨、便捷的参观体验。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const serviceList = ref([
  { icon: '🧳', name: '行李寄存', desc: '提供免费行李寄存服务，大件行李及背包可在入口寄存处存放，离馆时取回。', tag: '免费' },
  { icon: '♿', name: '轮椅借用', desc: '残障人士及行动不便观众可在服务台免费借用轮椅，凭身份证登记即可。', tag: '免费' },
  { icon: '👶', name: '母婴室', desc: '一楼设有母婴室，配备婴儿护理台、哺乳区等设施，为带婴家庭提供便利。', tag: '免费' },
  { icon: '💧', name: '饮水点', desc: '各楼层均设有饮水点，提供冷热饮用水，观众可自带水杯取用。', tag: '免费' },
  { icon: '🔍', name: '失物招领', desc: '如不慎遗失物品，请前往一楼服务台登记查询，工作人员将协助寻找。', tag: '免费' },
  { icon: '📱', name: '充电服务', desc: '一楼休息区设有共享充电宝及手机充电站，方便观众充电。', tag: '收费' },
  { icon: '☂️', name: '雨伞借用', desc: '雨天可在一楼服务台借用爱心雨伞，归还时退还押金。', tag: '押金' },
  { icon: '🏥', name: '急救服务', desc: '场馆配备急救箱及AED设备，遇紧急情况请立即联系现场工作人员。', tag: '免费' }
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

.service-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
  margin-bottom: 40px;
}
.service-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  position: relative; transition: transform 0.3s;
}
.service-card:hover { transform: translateY(-5px); }
.service-icon { font-size: 40px; margin-bottom: 12px; }
.service-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.service-card p { font-size: 14px; line-height: 1.8; color: #555; margin-bottom: 12px; }
.service-tag {
  display: inline-block; padding: 3px 12px; border-radius: 20px;
  font-size: 12px; font-weight: bold;
}
.service-card:nth-child(6n+1) .service-tag,
.service-card:nth-child(6n+2) .service-tag,
.service-card:nth-child(6n+3) .service-tag,
.service-card:nth-child(6n+4) .service-tag,
.service-card:nth-child(6n+5) .service-tag { background: #e8f5e9; color: #2e7d32; }
.service-card:nth-child(6) .service-tag { background: #fff3e0; color: #e65100; }
.service-card:nth-child(7) .service-tag { background: #fff3e0; color: #e65100; }
.service-card:nth-child(8) .service-tag { background: #e8f5e9; color: #2e7d32; }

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
  .service-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
