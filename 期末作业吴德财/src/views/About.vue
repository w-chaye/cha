<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">关于我们</span>
      </div>
      <div class="main-box">
        <h2 class="title">场馆简介</h2>
        <div class="content">
          <p>福建博物院坐落于福州市西湖公园旁，是集文物保护、文物考古、历史、自然标本、艺术研究为一体的省级综合性博物馆，为国家一级博物馆。</p>
          <p>博物院占地面积广阔，主体建筑气势恢宏，馆内拥有丰富的馆藏文物，涵盖青铜器、陶瓷器、书画、漆器、玉器、民俗文物、自然标本等多个门类，全面展现福建从古至今的历史脉络、人文风貌与自然生态。</p>
          <p>自建馆以来，福建博物院始终坚守文化传承使命，积极开展展览陈列、社会教育、学术研究、文化交流等工作，常年推出各类主题展览、公益讲座、研学活动，成为传播八闽文化、连接古今文明的重要窗口。</p>
        </div>

        <h2 class="title">发展历程</h2>
        <div class="content">
          <p>福建博物院前身可追溯至近代省立博物馆，历经数次迁址、整合、扩建。新世纪新馆落成开放，硬件设施、展陈水平、服务能力全面升级。</p>
          <p>多年来，场馆先后获评多项国家级荣誉，不断推进文物数字化保护、对外文化交流、公共文化服务建设，立足福建、面向全国、联通海内外，持续讲好福建历史文化故事。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 30px 0 50px;
  background: #f8f9fa;
  min-height: calc(100vh - 180px);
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
.breadcrumb .cur {
  color: #333;
}
.main-box {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.title {
  font-size: 24px;
  color: #0a2463;
  border-left: 4px solid #d4b87a;
  padding-left: 12px;
  margin: 0 0 20px;
}
.content p {
  font-size: 16px;
  line-height: 2;
  text-indent: 2em;
  color: #444;
  margin-bottom: 16px;
}
</style>