<template>
  <div class="event-detail">
    <div class="container">
      <div class="detail-wrap">
        <h1 class="detail-title">“山海交响”——福建当代艺术展</h1>
        <div class="detail-info">
          <p><strong>展览时间：</strong>2024年07月01日 — 2024年09月30日</p>
          <p><strong>展览地点：</strong>福建博物院 一号展厅</p>
          <p><strong>主办单位：</strong>福建博物院、福建省美术家协会</p>
        </div>
        <div class="detail-banner">
          <img src="/images/c1.jpg" alt="展览大图">
        </div>
        <div class="detail-content">
          <h3>展览简介</h3>
          <p>福建依山傍海，山水文化源远流长，孕育了独树一帜的地域艺术风格。本次“山海交响”当代艺术展，以“山”与“海”为核心主题，汇集全省各地优秀当代艺术家作品百余件。</p>
          <p>展品涵盖国画、油画、雕塑、综合材料、装置艺术等多个门类，艺术家们以不同的艺术视角，描绘福建秀美山川、浩瀚海洋、城乡风貌、人文风情，将传统文脉与现代艺术表达相结合，展现新时代福建的精神风貌。</p>
          <h3>参观须知</h3>
          <p>1. 本展览免费对外开放，入馆需凭本人有效身份证件实名登记；</p>
          <p>2. 展厅内请勿触摸展品、展柜，禁止追逐喧哗；</p>
          <p>3. 拍照禁止使用闪光灯、补光灯，禁止使用无人机拍摄；</p>
          <p>4. 展览期间每周二至周日开放，周一闭馆（法定节假日除外）。</p>
          <h3>温馨提示</h3>
          <p>展览周期较长，欢迎广大市民、艺术爱好者、师生团体前来观展。博物院同步配套艺术解读展板、语音讲解服务，助力观众深度理解作品内涵。</p>
        </div>
        <div class="back-box">
          <router-link to="/events" class="back">← 返回展览列表</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.event-detail {
  padding: 50px 0;
  background: #f8f9fa;
}
.detail-wrap {
  background: #fff;
  padding: 50px;
  border-radius: 8px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.1);
}
.detail-title {
  font-size: 30px;
  color: #0a2463;
  text-align: center;
  margin-bottom: 25px;
}
.detail-info {
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
  margin-bottom: 30px;
  color: #555;
  font-size: 16px;
}
.detail-info p {
  margin-bottom: 10px;
}
.detail-banner {
  text-align: center;
  margin-bottom: 40px;
}
.detail-banner img {
  width: 900px;
  max-width: 100%;
  height: auto;
  border-radius: 6px;
}
.detail-content h3 {
  font-size: 20px;
  color: #0a2463;
  margin: 30px 0 15px;
  border-left: 4px solid #d4b87a;
  padding-left: 12px;
}
.detail-content p {
  font-size: 16px;
  line-height: 2;
  color: #333;
  text-indent: 2em;
  margin-bottom: 15px;
}
.back-box {
  margin-top: 50px;
  text-align: center;
}
.back {
  display: inline-block;
  padding: 10px 25px;
  background: #0a2463;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
}
.back:hover {
  background: #081d4f;
}
</style>