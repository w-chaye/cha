<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>预约服务</h1>
        <p>实名预约 · 快速入馆</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/visit">参观服务</router-link>
        <span>/</span>
        <span class="cur">预约服务</span>
      </div>

      <div class="reserve-steps">
        <div class="step-item" v-for="(item, idx) in steps" :key="idx">
          <div class="step-num">{{ idx + 1 }}</div>
          <div class="step-line" v-if="idx < steps.length - 1"></div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">预约须知</h3>
        <div class="rule-list">
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>免费开放，观众凭本人身份证等有效证件实名预约入馆，每人每日限预约一次。</p>
          </div>
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>个人参观可通过官方微信公众号、官网在线预约，预约成功后将收到确认信息。</p>
          </div>
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>10人以上团体参观请提前3个工作日电话预约，预约电话：<strong>0591-83757670</strong>。</p>
          </div>
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>预约后如无法按时参观，请提前取消预约，以便其他观众安排参观。</p>
          </div>
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>65岁以上老人、残障人士可凭相关证件优先入馆，无需在线预约。</p>
          </div>
          <div class="rule-item">
            <span class="rule-dot"></span>
            <p>未满14周岁的未成年人须由成年人陪同入馆。</p>
          </div>
        </div>
      </div>

      <div class="contact-cards">
        <div class="contact-card">
          <div class="contact-icon">📞</div>
          <h3>预约咨询</h3>
          <p>0591-83757670</p>
          <p class="time">工作日 09:00-17:00</p>
        </div>
        <div class="contact-card">
          <div class="contact-icon">📱</div>
          <h3>微信预约</h3>
          <p>关注"福建博物院"官方微信公众号</p>
          <p class="time">点击"参观预约"即可在线预约</p>
        </div>
        <div class="contact-card">
          <div class="contact-icon">🌐</div>
          <h3>官网预约</h3>
          <p>www.fjbwy.com</p>
          <p class="time">首页"在线预约"入口</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const steps = ref([
  { title: '选择日期', desc: '通过官方渠道选择参观日期和时段' },
  { title: '填写信息', desc: '输入姓名、身份证号等实名信息' },
  { title: '确认预约', desc: '提交预约并保存确认信息' },
  { title: '到馆参观', desc: '凭身份证原件在预约时段入馆' }
])
</script>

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

.reserve-steps {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 50px; position: relative; padding: 40px 20px;
  background: #fff; border-radius: 8px; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}
.step-item { text-align: center; flex: 1; position: relative; }
.step-num {
  width: 50px; height: 50px; border-radius: 50%;
  background: #0a2463; color: #fff; font-size: 22px; font-weight: bold;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 15px;
}
.step-line {
  position: absolute; top: 25px; left: calc(50% + 30px);
  width: calc(100% - 60px); height: 2px; background: #d4b87a;
}
.step-item h3 { font-size: 17px; color: #0a2463; margin-bottom: 8px; }
.step-item p { font-size: 14px; color: #666; line-height: 1.6; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 40px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.rule-list { display: flex; flex-direction: column; gap: 18px; }
.rule-item { display: flex; align-items: flex-start; gap: 12px; }
.rule-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #d4b87a; flex-shrink: 0; margin-top: 8px;
}
.rule-item p { font-size: 16px; line-height: 1.8; color: #444; }

.contact-cards {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px;
  margin-bottom: 40px;
}
.contact-card {
  background: #fff; border-radius: 8px; padding: 30px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a;
}
.contact-icon { font-size: 40px; margin-bottom: 15px; }
.contact-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.contact-card p { font-size: 15px; color: #444; margin-bottom: 6px; }
.contact-card .time { font-size: 14px; color: #999; }

@media (max-width: 768px) {
  .reserve-steps { flex-direction: column; gap: 20px; }
  .step-line { display: none; }
  .contact-cards { grid-template-columns: 1fr; }
}
</style>
