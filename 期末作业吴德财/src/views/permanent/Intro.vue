<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>展厅介绍</h1>
        <p>千年文明 · 展陈呈现</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">展厅介绍</span>
      </div>

      <div class="hall-list">
        <div class="hall-card" v-for="(item, idx) in hallList" :key="idx">
          <div class="hall-num">{{ String(idx + 1).padStart(2, '0') }}</div>
          <div class="hall-content">
            <h3>{{ item.name }}</h3>
            <p class="hall-floor">{{ item.floor }}</p>
            <p class="hall-desc">{{ item.desc }}</p>
            <div class="hall-tags">
              <span v-for="(tag, i) in item.tags" :key="i">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const hallList = ref([
  { name: '福建古代文明之光', floor: '二层 · 常设展厅', desc: '以历史时序为主线，系统陈列从远古先秦、汉唐、宋元至明清的各类馆藏珍品，涵盖陶器、青铜器、玉器、瓷器、书画等文物，完整梳理福建数千年文明发展脉络，是了解福建历史的核心展区。', tags: ['核心展厅', '300+件展品'] },
  { name: '闽越王国专题展', floor: '二层 · 常设展厅', desc: '聚焦先秦至汉代闽越部族历史文化，展出出土青铜器、生活陶器、兵器、生产工具等文物，结合史料与考古发现，还原古闽地自然环境与社会形态，再现神秘灿烂的闽越文明。', tags: ['专题展', '考古发现'] },
  { name: '海上丝路贸易展', floor: '二层 · 常设展厅', desc: '福建是古代海上丝绸之路的重要起点，本展区集中展示外销瓷器、贸易器具、航海相关文物，讲述古代商船扬帆远航、中外商贸往来、文化互通的历史。', tags: ['海丝主题', '外销瓷'] },
  { name: '福建民俗文化展', floor: '三层 · 常设展厅', desc: '汇集传统服饰、戏曲道具、生活器具、节庆用品、民间工艺等实物，全方位展示福建各地特色民俗、传统技艺、婚丧嫁娶等民间风貌。', tags: ['民俗', '非遗'] },
  { name: '自然馆', floor: '三层 · 常设展厅', desc: '展出福建特有的动植物标本、地质矿产、古生物化石等自然标本，展现福建丰富的自然资源与生态环境，是青少年科普教育的重要场所。', tags: ['科普', '自然标本'] },
  { name: '书画展厅', floor: '三层 · 常设展厅', desc: '定期轮换展出馆藏历代书画精品，涵盖山水、花鸟、人物等多种题材，笔墨精妙，风格各异，展示中华书画艺术的深厚底蕴。', tags: ['书画', '轮换展出'] }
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

.hall-list { display: flex; flex-direction: column; gap: 25px; }
.hall-card {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
  gap: 25px; transition: transform 0.3s;
}
.hall-card:hover { transform: translateX(5px); }
.hall-num {
  font-size: 42px; color: #d4b87a; font-weight: bold;
  flex-shrink: 0; min-width: 60px; line-height: 1;
}
.hall-content h3 { font-size: 22px; color: #0a2463; margin-bottom: 8px; }
.hall-floor { font-size: 14px; color: #d4b87a; margin-bottom: 12px; }
.hall-desc { font-size: 16px; line-height: 1.8; color: #555; margin-bottom: 15px; }
.hall-tags { display: flex; gap: 8px; }
.hall-tags span {
  padding: 4px 12px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 13px;
}
</style>
