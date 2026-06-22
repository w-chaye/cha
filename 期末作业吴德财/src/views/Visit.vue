<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">参观指南</span>
      </div>
      <div class="main-box">
        <div class="info-item">
          <h3>开放时间</h3>
          <p>周二至周日：09:00 — 17:00（16:00停止入馆）</p>
          <p>周一闭馆（法定节假日除外，节假日正常开放）</p>
        </div>
        <div class="info-item">
          <h3>门票信息</h3>
          <p>免费对外开放，实行实名预约参观</p>
          <p>观众凭本人身份证等有效证件登记入馆</p>
        </div>
        <div class="info-item">
          <h3>场馆地址</h3>
          <p>福建省福州市鼓楼区湖头街96号</p>
        </div>
        <div class="info-item">
          <h3>交通指引</h3>
          <p>公交：乘坐多路公交至【西湖】站、【福建博物院】站下车即达</p>
          <p>自驾：院内设有公共停车场，车位有限，建议绿色出行</p>
        </div>
        <div class="info-item">
          <h3>参观须知</h3>
          <p>1. 展厅内严禁吸烟、喧哗、追逐打闹；</p>
          <p>2. 请勿触摸展品、展柜及各类设施；</p>
          <p>3. 拍照禁止使用闪光灯、补光设备，禁止无人机拍摄；</p>
          <p>4. 衣冠不整、醉酒人员谢绝入馆；</p>
          <p>5. 大件行李可寄存至入口寄存处。</p>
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
.main-box {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.info-item {
  margin-bottom: 30px;
}
.info-item h3 {
  font-size: 20px;
  color: #0a2463;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid #eee;
}
.info-item p {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
  margin: 6px 0;
}
</style>