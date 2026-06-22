<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>当前展览</h1>
        <p>精彩展出 · 不容错过</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">当前展览</span>
      </div>

      <div class="exhibit-list">
        <div class="exhibit-item" v-for="(item, idx) in currentExhibits" :key="idx">
          <div class="exhibit-img">
            <img :src="item.img" :alt="item.name">
            <span class="exhibit-badge">展出中</span>
          </div>
          <div class="exhibit-detail">
            <h3>{{ item.name }}</h3>
            <div class="exhibit-meta">
              <span>展期：{{ item.date }}</span>
              <span>地点：{{ item.place }}</span>
            </div>
            <p>{{ item.desc }}</p>
            <div class="exhibit-highlights">
              <span v-for="(h, i) in item.highlights" :key="i">{{ h }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const currentExhibits = ref([
  {
    img: '/images/c1.jpg', name: '海上丝绸之路的明珠——福建与世界',
    date: '2026年3月 — 2026年9月', place: '1号临时展厅',
    desc: '本次特展汇集数百件与海上丝绸之路相关的珍贵文物，从贸易、文化、宗教、民俗多个角度，深度解读福建作为海丝起点的历史价值与文化内涵。展品涵盖外销瓷、贸易摆件、航海器具、文书典籍等，内容丰富，看点十足。',
    highlights: ['300+件文物', '沉浸式体验', '中英双语展板']
  },
  {
    img: '/images/c2.jpg', name: '闽越遗韵——福建古代青铜文化特展',
    date: '2026年5月 — 2026年12月', place: '2号临时展厅',
    desc: '聚焦福建出土的商周至汉代青铜器，以实物还原闽越先民的生产生活、礼仪祭祀、战争军事等场景，展现古闽大地青铜文明的独特魅力。',
    highlights: ['100+件青铜器', '首次集中展出', '互动体验区']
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

.exhibit-list { display: flex; flex-direction: column; gap: 30px; }
.exhibit-item {
  background: #fff; border-radius: 8px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
}
.exhibit-img { width: 400px; min-height: 280px; position: relative; flex-shrink: 0; }
.exhibit-img img { width: 100%; height: 100%; object-fit: cover; }
.exhibit-badge {
  position: absolute; top: 15px; left: 15px;
  padding: 4px 14px; background: #d4b87a; color: #0a2463;
  border-radius: 4px; font-size: 13px; font-weight: bold;
}
.exhibit-detail { flex: 1; padding: 30px; }
.exhibit-detail h3 { font-size: 22px; color: #0a2463; margin-bottom: 12px; }
.exhibit-meta { display: flex; gap: 20px; margin-bottom: 15px; }
.exhibit-meta span { font-size: 14px; color: #999; }
.exhibit-detail p { font-size: 16px; line-height: 1.8; color: #555; margin-bottom: 15px; }
.exhibit-highlights { display: flex; gap: 8px; }
.exhibit-highlights span {
  padding: 4px 12px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 13px;
}

@media (max-width: 768px) {
  .exhibit-item { flex-direction: column; }
  .exhibit-img { width: 100%; min-height: 200px; }
}
</style>
