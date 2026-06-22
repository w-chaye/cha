<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">常设展览</span>
      </div>
      <h2 class="page-title">常设展览</h2>
      <p class="page-desc">常年开放 · 品读八闽千年文明</p>

      <div class="text-list">
        <div class="text-item">
          <h3>福建古代文明之光</h3>
          <p>本展厅以历史时序为主线，系统陈列从远古先秦、汉唐、宋元至明清的各类馆藏珍品。涵盖陶器、青铜器、玉器、瓷器、书画等文物，完整梳理福建地区数千年文明发展脉络，直观展现地域文化的起源、交融与传承，是了解福建历史的核心展区。</p>
        </div>

        <div class="text-item">
          <h3>闽越王国专题展</h3>
          <p>聚焦先秦至汉代闽越部族历史文化，展出出土青铜器、生活陶器、兵器、生产工具等文物。结合史料与考古发现，还原古闽地自然环境、社会形态、生活习俗与手工业水平，再现神秘灿烂的闽越文明。</p>
        </div>

        <div class="text-item">
          <h3>海上丝路贸易展</h3>
          <p>福建是古代海上丝绸之路的重要起点。本展区集中展示外销瓷器、贸易器具、航海相关文物，讲述古代商船扬帆远航、中外商贸往来、文化互通的历史，见证福建在海上丝绸之路中不可替代的枢纽地位。</p>
        </div>

        <div class="text-item">
          <h3>福建民俗文化展</h3>
          <p>汇集传统服饰、戏曲道具、生活器具、节庆用品、民间工艺等实物，全方位展示福建各地特色民俗、传统技艺、婚丧嫁娶、岁时节令等民间风貌，感受浓郁鲜活的乡土文化与人文气息。</p>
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
  margin: 0 0 15px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}
.text-item p {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
  text-indent: 2em;
  margin: 0;
}
</style>