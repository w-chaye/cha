<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>交通指引</h1>
        <p>绿色出行 · 便捷到达</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">交通指引</span>
      </div>

      <div class="traffic-cards">
        <div class="traffic-card" v-for="(item, idx) in trafficList" :key="idx">
          <div class="traffic-icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <div class="traffic-detail" v-for="(line, i) in item.lines" :key="i">
            <p><strong>{{ line.label }}</strong></p>
            <p>{{ line.desc }}</p>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">出行建议</h3>
        <div class="tip-list">
          <div class="tip-item">
            <span class="tip-tag">推荐</span>
            <p>建议优先选择公共交通出行，周末及节假日周边停车位紧张。</p>
          </div>
          <div class="tip-item">
            <span class="tip-tag">注意</span>
            <p>自驾观众请从湖头街入口进入院区停车场，车位有限，先到先得。</p>
          </div>
          <div class="tip-item">
            <span class="tip-tag">提示</span>
            <p>博物院位于西湖公园旁，周边风景优美，可一并游览。</p>
          </div>
        </div>
      </div>

      <div class="address-box">
        <div class="address-icon">📍</div>
        <div>
          <h3>导航地址</h3>
          <p>福建省福州市鼓楼区湖头街96号 福建博物院</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const trafficList = ref([
  {
    icon: '🚌', title: '公交线路',
    lines: [
      { label: '直达线路', desc: '乘坐1路、109路、111路至「福建博物院」站下车' },
      { label: '周边站点', desc: '乘坐74路、88路至「西湖」站下车，步行约5分钟' }
    ]
  },
  {
    icon: '🚇', title: '地铁线路',
    lines: [
      { label: '1号线', desc: '乘坐地铁1号线至「屏山站」B出口，步行约15分钟' },
      { label: '4号线', desc: '乘坐地铁4号线至「西门站」，步行约10分钟' }
    ]
  },
  {
    icon: '🚗', title: '自驾路线',
    lines: [
      { label: '停车场', desc: '院内设有公共停车场，入口位于湖头街，车位约200个' },
      { label: '收费标准', desc: '前2小时免费，之后每小时5元，每日封顶30元' }
    ]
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

.traffic-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 40px;
}
.traffic-card {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.traffic-icon { font-size: 40px; margin-bottom: 15px; }
.traffic-card h3 { font-size: 20px; color: #0a2463; margin-bottom: 20px; }
.traffic-detail { margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f0f0f0; }
.traffic-detail:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
.traffic-detail p { font-size: 15px; line-height: 1.8; color: #555; margin: 4px 0; }
.traffic-detail strong { color: #333; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 40px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.tip-list { display: flex; flex-direction: column; gap: 18px; }
.tip-item { display: flex; align-items: flex-start; gap: 12px; }
.tip-tag {
  display: inline-block; padding: 3px 12px; background: #d4b87a;
  color: #0a2463; border-radius: 4px; font-size: 13px;
  font-weight: bold; flex-shrink: 0; margin-top: 2px;
}
.tip-item p { font-size: 16px; line-height: 1.8; color: #444; }

.address-box {
  background: #fff; border-radius: 8px; padding: 30px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
  align-items: center; gap: 20px;
}
.address-icon { font-size: 36px; }
.address-box h3 { font-size: 18px; color: #0a2463; margin-bottom: 6px; }
.address-box p { font-size: 16px; color: #555; }

@media (max-width: 768px) {
  .traffic-cards { grid-template-columns: 1fr; }
}
</style>
