<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>开放时间</h1>
        <p>合理安排 · 便捷参观</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">开放时间</span>
      </div>

      <div class="time-card main-card">
        <div class="time-row">
          <div class="time-label">周二至周日</div>
          <div class="time-value">09:00 — 17:00</div>
          <div class="time-note">16:30停止入馆</div>
        </div>
        <div class="time-row closed">
          <div class="time-label">周一</div>
          <div class="time-value">闭馆</div>
          <div class="time-note">法定节假日除外</div>
        </div>
      </div>

      <div class="notice-section">
        <h3 class="section-title">参观提示</h3>
        <div class="notice-list">
          <div class="notice-item">
            <span class="notice-num">1</span>
            <div class="notice-content">
              <h4>免费开放</h4>
              <p>福建博物院免费向公众开放，观众须凭有效身份证件实名登记入馆。</p>
            </div>
          </div>
          <div class="notice-item">
            <span class="notice-num">2</span>
            <div class="notice-content">
              <h4>节假日安排</h4>
              <p>法定节假日期间正常开放，具体安排以官网公告为准，建议出行前提前确认。</p>
            </div>
          </div>
          <div class="notice-item">
            <span class="notice-num">3</span>
            <div class="notice-content">
              <h4>团体参观</h4>
              <p>10人以上团体请提前3个工作日预约，预约电话：0591-83757670。</p>
            </div>
          </div>
          <div class="notice-item">
            <span class="notice-num">4</span>
            <div class="notice-content">
              <h4>特殊情况</h4>
              <p>遇重大活动或极端天气，可能临时调整开放时间，请关注官方通知。</p>
            </div>
          </div>
        </div>
      </div>

      <div class="address-box">
        <div class="address-icon">📍</div>
        <div>
          <h3>场馆地址</h3>
          <p>福建省福州市鼓楼区湖头街96号（福州西湖公园旁）</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup></script>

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

.main-card {
  background: #fff; border-radius: 8px; padding: 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 40px;
}
.time-row {
  display: flex; align-items: center; gap: 30px;
  padding: 20px 0; border-bottom: 1px solid #f0f0f0;
}
.time-row:last-child { border-bottom: none; }
.time-label { font-size: 18px; color: #333; min-width: 120px; font-weight: bold; }
.time-value { font-size: 28px; color: #0a2463; font-weight: bold; }
.time-note { font-size: 15px; color: #999; }
.time-row.closed .time-value { color: #c81623; }

.notice-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 40px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.notice-list { display: flex; flex-direction: column; gap: 20px; }
.notice-item { display: flex; gap: 20px; align-items: flex-start; }
.notice-num {
  width: 36px; height: 36px; background: #0a2463; color: #fff;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: bold; flex-shrink: 0;
}
.notice-content h4 { font-size: 17px; color: #333; margin-bottom: 6px; }
.notice-content p { font-size: 15px; line-height: 1.8; color: #666; margin: 0; }

.address-box {
  background: #fff; border-radius: 8px; padding: 30px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
  align-items: center; gap: 20px;
}
.address-icon { font-size: 36px; }
.address-box h3 { font-size: 18px; color: #0a2463; margin-bottom: 6px; }
.address-box p { font-size: 16px; color: #555; }
</style>
