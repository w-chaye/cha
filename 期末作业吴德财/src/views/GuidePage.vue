<template>
  <div class="guide-page">
    <div class="container">
      <h2 class="page-title">参观指南</h2>
      <p class="page-desc">贴心服务，便捷游览</p>

      <div class="guide-box">
        <div class="guide-item">
          <h3>一、开放时间</h3>
          <p>每周二至周日 09:00 — 18:00（17:00停止入馆）</p>
          <p>每周一闭馆（法定节假日除外，节假日正常开放）</p>
        </div>

        <div class="guide-item">
          <h3>二、场馆地址</h3>
          <p>福建省福州市鼓楼区湖头街96号（福州西湖公园旁）</p>
        </div>

        <div class="guide-item">
          <h3>三、参观须知</h3>
          <p>1. 场馆免费对外开放，游客凭有效身份证件实名登记入馆；</p>
          <p>2. 展厅内禁止吸烟、大声喧哗、追逐打闹；</p>
          <p>3. 请勿触摸文物、展柜及展厅设施；</p>
          <p>4. 携带大件行李、包裹需配合安检寄存；</p>
          <p>5. 展厅内拍照请勿使用闪光灯，禁止使用无人机拍摄。</p>
        </div>

        <div class="guide-item">
          <h3>四、官方渠道</h3>
          <p>如需了解更多展览资讯、活动预告、线上展厅，请访问官方网站：</p>
          <a href="https://www.fjbwy.com/home" target="_blank" class="go-official">立即进入福建博物院官网</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.guide-box {
  background: #fff;
  padding: 50px;
  border-radius: 10px;
  box-shadow: 0 3px 20px rgba(0,0,0,0.1);
  margin-bottom: 80px;
}
.guide-item {
  margin-bottom: 35px;
}
.guide-item h3 {
  font-size: 22px;
  color: #0a2463;
  margin-bottom: 15px;
  border-left: 5px solid #d4b87a;
  padding-left: 12px;
}
.guide-item p {
  font-size: 16px;
  margin-bottom: 10px;
  padding-left: 17px;
}
.go-official {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 25px;
  background-color: #0a2463;
  color: #fff;
  border-radius: 6px;
  transition: background 0.3s;
}
.go-official:hover {
  background-color: #081d4f;
}
</style>