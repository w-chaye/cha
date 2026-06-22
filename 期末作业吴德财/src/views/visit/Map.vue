<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>院区地图</h1>
        <p>清晰指引 · 轻松游览</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">院区地图</span>
      </div>

      <div class="map-layout">
        <div class="map-main">
          <div class="floor-card" v-for="(floor, idx) in floorList" :key="idx">
            <div class="floor-badge">{{ floor.name }}</div>
            <div class="floor-rooms">
              <div class="room-tag" v-for="(room, i) in floor.rooms" :key="i">{{ room }}</div>
            </div>
          </div>
        </div>
        <div class="map-sidebar">
          <div class="legend">
            <h3>图例说明</h3>
            <div class="legend-item">
              <span class="legend-dot" style="background:#0a2463"></span>
              <span>常设展厅</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background:#d4b87a"></span>
              <span>临时展厅</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background:#4caf50"></span>
              <span>公共服务区</span>
            </div>
            <div class="legend-item">
              <span class="legend-dot" style="background:#ff9800"></span>
              <span>文创商店</span>
            </div>
          </div>
          <div class="tips-box">
            <h3>温馨提示</h3>
            <p>各楼层均设有卫生间和休息区，如需帮助请咨询现场工作人员或前往一楼服务台。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const floorList = ref([
  { name: '一层', rooms: ['服务大厅', '1号临时展厅', '2号临时展厅', '文创商店', '寄存处', '休息区'] },
  { name: '二层', rooms: ['福建古代文明之光', '闽越王国专题展', '海上丝路贸易展', '序厅'] },
  { name: '三层', rooms: ['福建民俗文化展', '自然馆', '书画展厅', '3号临时展厅'] },
  { name: '四层', rooms: ['数字展厅', '学术报告厅', '青少年活动中心', '多功能厅'] }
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

.map-layout { display: flex; gap: 30px; }
.map-main { flex: 1; display: flex; flex-direction: column; gap: 25px; }
.floor-card {
  background: #fff; border-radius: 8px; padding: 25px 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
  align-items: flex-start; gap: 20px;
}
.floor-badge {
  background: #0a2463; color: #fff; padding: 8px 18px;
  border-radius: 6px; font-size: 18px; font-weight: bold;
  flex-shrink: 0; min-width: 60px; text-align: center;
}
.floor-rooms { display: flex; flex-wrap: wrap; gap: 10px; }
.room-tag {
  padding: 6px 16px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 14px;
}

.map-sidebar { width: 260px; flex-shrink: 0; }
.legend, .tips-box {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 20px;
}
.legend h3, .tips-box h3 {
  font-size: 18px; color: #0a2463; margin-bottom: 15px;
  padding-bottom: 10px; border-bottom: 1px solid #eee;
}
.legend-item { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; font-size: 15px; color: #444; }
.legend-dot { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
.tips-box p { font-size: 15px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .map-layout { flex-direction: column; }
  .map-sidebar { width: 100%; }
}
</style>
