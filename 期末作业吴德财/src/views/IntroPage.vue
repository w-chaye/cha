<template>
  <div class="intro-page">
    <div class="container">
      <h2 class="page-title">福建博物院简介</h2>
      <p class="page-desc">传承八闽历史文脉，守护千年文化瑰宝</p>

      <div class="intro-content">
        <div class="intro-img">
          <img src="/images/intro.jpg" alt="福建博物院主楼">
        </div>
        <div class="intro-text">
          <p>福建博物院坐落于福州市西湖之畔，是福建省规模最大、集文物保护、文物考古、历史、自然标本、艺术研究为一体的省级综合性博物馆，同时也是国家一级博物馆、全国爱国主义教育示范基地。</p>
          <p>博物院占地面积广阔，建筑融合福建传统民居特色与现代建筑风格，庄重大气、古韵悠长。院内馆藏文物数量庞大，种类丰富，涵盖陶瓷器、青铜器、书画、玉器、漆器、金银器、民俗文物等数十个门类，上起远古先民遗物，下至近现代革命文物，完整勾勒出福建数千年的历史发展脉络。</p>
          <p>作为福建文化对外展示的重要窗口，福建博物院常年举办各类常设展览、临时特展、文化讲座、社教活动，积极开展文物交流、学术研究与文化传播工作。依托丰富的馆藏资源，向广大观众讲述闽地历史、海洋文化、民俗风情与海上丝绸之路的传奇故事。</p>
          <p>多年以来，福建博物院始终坚守文物保护与文化传承的使命，让沉睡在库房中的文物“活起来”，让优秀的八闽传统文化走向大众、走向全国、走向世界，成为展示福建地域文明、弘扬中华优秀传统文化的重要阵地。</p>
          <p>院内环境清幽雅致，园林与建筑交相辉映，不仅是参观学习、探寻历史的文化殿堂，也是市民休闲游览、感受传统文化的好去处。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.intro-content {
  display: flex;
  gap: 50px;
  margin-bottom: 80px;
  align-items: flex-start;
}
.intro-img img {
  width: 400px;
  height: 300px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}
.intro-text {
  flex: 1;
  font-size: 17px;
  text-indent: 2em;
}
.intro-text p {
  margin-bottom: 20px;
}
</style>