<template>
  <div class="news-detail">
    <div class="container">
      <div class="detail-box">
        <h1 class="detail-title">福建博物院荣获“全国最具创新力博物馆”称号</h1>
        <div class="detail-meta">
          <span>发布时间：2024-06-15</span>
          <span>来源：福建博物院官网</span>
          <span>编辑：宣传科</span>
        </div>
        <div class="detail-img">
          <img src="/images/intro.jpg" alt="新闻配图">
        </div>
        <div class="detail-content">
          <p>近日，全国博物馆创新发展评选活动结果正式公布，福建博物院凭借丰富的文化活动、创新的展陈形式、多元化的公众服务体系，成功获评“全国最具创新力博物馆”荣誉称号。</p>
          <p>本次评选由全国博物馆学会主办，面向全国各级各类博物馆开展，综合考察场馆运营、展览策划、社会教育、文物保护、数字化建设等多个维度，经过初审、复审、现场核验等多轮筛选，最终确定获奖名单。</p>
          <p>多年来，福建博物院立足八闽大地深厚的历史文化底蕴，坚持“让文物活起来”的发展理念。在展览方面，打破传统陈列模式，结合现代光影技术、数字互动设备，打造沉浸式观展体验；在公众服务方面，常态化开展讲座、研学、手工体验、志愿服务等活动，覆盖青少年、老年人、特殊群体等不同受众。</p>
          <p>同时，博物院大力推进数字化建设，上线线上展厅、文物数字库、云端讲解等功能，打破时空限制，让远在各地的观众也能足不出户欣赏馆藏珍品。一系列创新举措，获得了行业专家与广大观众的一致认可。</p>
          <p>福建博物院相关负责人表示，此次获奖既是鼓励也是鞭策。未来，场馆将继续深耕文化传承与创新，挖掘闽地历史文化内涵，推出更多优质展览与文化活动，搭建文化交流桥梁，持续讲好福建故事、中国故事。</p>
        </div>
        <div class="back-btn">
          <router-link to="/news">← 返回新闻列表</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.news-detail {
  padding: 50px 0;
  background: #f8f9fa;
}
.detail-box {
  background: #fff;
  padding: 50px;
  border-radius: 8px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.1);
}
.detail-title {
  font-size: 32px;
  color: #0a2463;
  text-align: center;
  margin-bottom: 20px;
  line-height: 1.4;
}
.detail-meta {
  text-align: center;
  color: #666;
  font-size: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
  margin-bottom: 30px;
}
.detail-meta span {
  margin: 0 15px;
}
.detail-img {
  text-align: center;
  margin-bottom: 35px;
}
.detail-img img {
  width: 800px;
  height: auto;
  max-width: 100%;
  border-radius: 6px;
}
.detail-content p {
  font-size: 17px;
  line-height: 2.2;
  color: #333;
  text-indent: 2em;
  margin-bottom: 20px;
}
.back-btn {
  margin-top: 40px;
  text-align: center;
}
.back-btn a {
  display: inline-block;
  padding: 10px 25px;
  background: #0a2463;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
}
.back-btn a:hover {
  background: #081d4f;
}
</style>