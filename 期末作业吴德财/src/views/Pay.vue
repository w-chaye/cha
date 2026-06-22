<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>订单支付</h1>
        <p>安全支付 · 放心购物</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/cultural">文创中心</router-link>
        <span>/</span>
        <span class="cur">订单支付</span>
      </div>

      <!-- 步骤条 -->
      <div class="steps-bar">
        <div class="step done"><span class="step-num">1</span>选购商品</div>
        <div class="step-line done"></div>
        <div class="step active"><span class="step-num">2</span>确认支付</div>
        <div class="step-line"></div>
        <div class="step"><span class="step-num">3</span>支付完成</div>
      </div>

      <!-- 订单商品 -->
      <div class="order-section">
        <h3 class="section-title">订单商品</h3>
        <div class="order-list">
          <div class="order-item" v-for="(item, idx) in selectGoods" :key="idx">
            <img :src="item.img" :alt="item.name">
            <div class="order-info">
              <span class="order-cat" v-if="item.category">{{ item.category }}</span>
              <h4>{{ item.name }}</h4>
            </div>
            <div class="order-price">¥{{ item.price }}</div>
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="order-section">
        <h3 class="section-title">选择支付方式</h3>
        <div class="pay-options">
          <label class="pay-option" :class="{ active: payType === 'wechat' }" @click="payType = 'wechat'">
            <div class="pay-icon wechat">微信</div>
            <span>微信支付</span>
            <div class="pay-radio" :class="{ checked: payType === 'wechat' }"></div>
          </label>
          <label class="pay-option" :class="{ active: payType === 'alipay' }" @click="payType = 'alipay'">
            <div class="pay-icon alipay">支付宝</div>
            <span>支付宝</span>
            <div class="pay-radio" :class="{ checked: payType === 'alipay' }"></div>
          </label>
        </div>
      </div>

      <!-- 支付操作 -->
      <div class="pay-action">
        <div class="pay-summary">
          <span class="pay-label">应付金额</span>
          <span class="pay-amount">¥{{ total }}</span>
        </div>
        <div class="pay-buttons">
          <button class="btn-back" @click="$router.go(-1)">返回选购</button>
          <button class="btn-pay" @click="showQrcode">确认支付</button>
        </div>
      </div>
    </div>

    <!-- 二维码弹窗 -->
    <div class="qrcode-modal" v-if="showModal" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ payType === 'wechat' ? '微信支付' : '支付宝' }}</h3>
          <button class="modal-close" @click="closeModal">×</button>
        </div>
        <div class="qrcode-box">
          <img
            class="pay-qr-img"
            :src="payType === 'wechat' ? '/images/wechat-qr.png' : '/images/alipay-qr.png'"
            alt="支付二维码"
          >
        </div>
        <p class="qr-tip">请使用{{ payType === 'wechat' ? '微信' : '支付宝' }}扫码支付</p>
        <p class="qr-amount">支付金额：<strong>¥{{ total }}</strong></p>
        <div class="modal-btns">
          <button class="btn-cancel" @click="closeModal">取消</button>
          <button class="btn-confirm" @click="confirmPaySuccess">已完成支付</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const selectGoods = ref([])
const total = ref(0)
const payType = ref('wechat')
const showModal = ref(false)

onMounted(() => {
  if (route.query.goods && route.query.total) {
    selectGoods.value = JSON.parse(route.query.goods)
    total.value = Number(route.query.total)
  } else {
    alert('暂无订单信息，请重新选择商品！')
    router.push('/cultural')
  }
})

const showQrcode = () => { showModal.value = true }
const closeModal = () => { showModal.value = false }
const confirmPaySuccess = () => {
  alert(`已选择${payType.value === 'wechat' ? '微信' : '支付宝'}，支付金额 ¥${total.value}，支付成功！`)
  closeModal()
}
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

/* 步骤条 */
.steps-bar {
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 40px; gap: 0;
}
.step {
  display: flex; align-items: center; gap: 8px;
  font-size: 15px; color: #bbb;
}
.step-num {
  width: 30px; height: 30px; border-radius: 50%;
  background: #e0e0e0; color: #999;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: bold;
}
.step.done { color: #0a2463; }
.step.done .step-num { background: #0a2463; color: #fff; }
.step.active { color: #d4b87a; font-weight: bold; }
.step.active .step-num { background: #d4b87a; color: #0a2463; }
.step-line {
  width: 80px; height: 2px; background: #e0e0e0; margin: 0 10px;
}
.step-line.done { background: #0a2463; }

/* 订单区域 */
.order-section {
  background: #fff; border-radius: 8px; padding: 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 25px;
}
.section-title {
  font-size: 20px; color: #0a2463; margin-bottom: 20px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.order-list { display: flex; flex-direction: column; gap: 15px; }
.order-item {
  display: flex; align-items: center; gap: 15px;
  padding: 12px; background: #f8f9fa; border-radius: 6px;
}
.order-item img {
  width: 70px; height: 70px; object-fit: cover;
  border-radius: 4px; flex-shrink: 0;
}
.order-info { flex: 1; }
.order-cat { font-size: 12px; color: #d4b87a; font-weight: bold; }
.order-info h4 { font-size: 16px; color: #333; margin: 4px 0 0; }
.order-price { font-size: 18px; color: #c81623; font-weight: bold; flex-shrink: 0; }

/* 支付方式 */
.pay-options { display: flex; gap: 20px; }
.pay-option {
  flex: 1; display: flex; align-items: center; gap: 12px;
  padding: 18px 20px; background: #f8f9fa; border-radius: 8px;
  cursor: pointer; border: 2px solid transparent; transition: all 0.3s;
}
.pay-option.active { border-color: #0a2463; background: #f0f4ff; }
.pay-icon {
  width: 44px; height: 44px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: bold; color: #fff;
}
.pay-icon.wechat { background: #07c160; }
.pay-icon.alipay { background: #1677ff; }
.pay-option span { font-size: 16px; color: #333; flex: 1; }
.pay-radio {
  width: 20px; height: 20px; border-radius: 50%;
  border: 2px solid #ccc; transition: all 0.3s;
}
.pay-radio.checked { border-color: #0a2463; background: #0a2463; position: relative; }
.pay-radio.checked::after {
  content: '✓'; position: absolute; color: #fff;
  font-size: 12px; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}

/* 支付操作 */
.pay-action {
  background: #fff; border-radius: 8px; padding: 25px 30px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 50px;
}
.pay-summary { display: flex; align-items: baseline; gap: 10px; }
.pay-label { font-size: 16px; color: #666; }
.pay-amount { font-size: 28px; color: #c81623; font-weight: bold; }
.pay-buttons { display: flex; gap: 15px; }
.btn-back {
  padding: 10px 25px; background: #fff; color: #555;
  border: 1px solid #ccc; border-radius: 25px;
  font-size: 15px; cursor: pointer; transition: all 0.3s;
}
.btn-back:hover { border-color: #999; }
.btn-pay {
  padding: 10px 35px;
  background: linear-gradient(135deg, #0a2463, #1a3a7a);
  color: #fff; border: none; border-radius: 25px;
  font-size: 15px; cursor: pointer; transition: transform 0.2s;
}
.btn-pay:hover { transform: scale(1.05); }

/* 二维码弹窗 */
.qrcode-modal {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5); display: flex;
  justify-content: center; align-items: center; z-index: 999;
}
.modal-content {
  background: #fff; padding: 30px; border-radius: 12px;
  width: 340px; text-align: center;
}
.modal-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 20px;
}
.modal-header h3 { font-size: 20px; color: #0a2463; margin: 0; }
.modal-close {
  width: 30px; height: 30px; border: none; background: #f5f5f5;
  border-radius: 50%; font-size: 18px; cursor: pointer; color: #999;
}
.qrcode-box { display: flex; justify-content: center; margin-bottom: 15px; }
.pay-qr-img { width: 160px; height: 160px; border: 1px solid #eee; border-radius: 8px; }
.qr-tip { font-size: 14px; color: #666; margin-bottom: 8px; }
.qr-amount { font-size: 16px; color: #333; margin-bottom: 20px; }
.qr-amount strong { color: #c81623; font-size: 22px; }
.modal-btns { display: flex; gap: 12px; justify-content: center; }
.btn-cancel {
  padding: 8px 22px; background: #f5f5f5; border: none;
  border-radius: 20px; cursor: pointer; color: #555;
}
.btn-confirm {
  padding: 8px 22px; background: #0a2463; color: #fff;
  border: none; border-radius: 20px; cursor: pointer;
}
</style>
