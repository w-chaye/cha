<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">临时展览</span>
      </div>
      <h2 class="page-title">临时展览</h2>
      <p class="page-desc">限时特展 · 邂逅不同主题文化</p>

      <div class="text-list">
        <div class="text-item">
          <h3>福航天下——海上丝绸之路记忆特展</h3>
          <p class="time">展期：2024-05-18 至 2024-11-18</p>
          <p>本次特展为国际博物馆日重磅活动，汇集数百件与海上丝绸之路相关的珍贵文物。展品涵盖外销瓷、贸易摆件、航海器具、文书典籍等，从贸易、文化、宗教、民俗多个角度，深度解读福建作为海丝起点的历史价值与文化内涵，内容丰富，看点十足。</p>
        </div>

        <div class="text-item">
          <h3>明清书画修复成果展</h3>
          <p class="time">展期：2024-05-28 至 2024-08-28</p>
          <p>经过两年多专业修复与养护，三十余件馆藏明清书画珍品正式对外展出。展品包含山水、人物、花鸟等多种题材，不仅展现古代书画艺术之美，同时展示纸质文物清洗、修补、全色、装裱等全套修复技艺，让观众了解文物背后的守护故事。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 30px 0 50px;
  background: #f8f9fa;
}
.breadcrumb {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}
.breadcrumb a {
  color: #0a2463;
  text-decoration: none;
}
.page-title {
  text-align: center;
  font-size: 36px;
  color: #0a2463;
  margin-bottom: 10px;
}
.page-desc {
  text-align: center;
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
}
.text-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}
.text-item {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.text-item h3 {
  font-size: 22px;
  color: #0a2463;
  margin: 0 0 10px;
}
.time {
  color: #d4b87a;
  font-size: 15px;
  margin: 0 0 15px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
  text-indent: 0;
}
.text-item p {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
  text-indent: 2em;
  margin: 0;
}
</style>