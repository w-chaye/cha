<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">联系我们</span>
      </div>
      <div class="main-box">
        <div class="contact-item">
          <h3>咨询电话</h3>
          <p>总机：0591-XXXXXXX</p>
          <p>讲解预约：0591-XXXXXXX</p>
          <p>投诉建议：0591-XXXXXXX</p>
        </div>
        <div class="contact-item">
          <h3>电子邮箱</h3>
          <p>service@fjmuseum.com</p>
        </div>
        <div class="contact-item">
          <h3>通讯地址</h3>
          <p>福建省福州市鼓楼区湖头街96号 福建博物院 办公室</p>
          <p>邮政编码：350001</p>
        </div>
        <div class="contact-item">
          <h3>工作邮箱</h3>
          <p>行政办公、合作洽谈、文物征集均可通过以上方式联系。</p>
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
.main-box {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.contact-item {
  margin-bottom: 25px;
}
.contact-item h3 {
  font-size: 20px;
  color: #0a2463;
  margin-bottom: 10px;
}
.contact-item p {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
  margin: 4px 0;
}
</style>