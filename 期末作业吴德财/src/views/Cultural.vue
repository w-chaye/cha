<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>文创中心</h1>
        <p>把博物馆的美好带回家</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <span class="cur">文创中心</span>
      </div>

      <!-- 品牌故事 -->
      <div class="brand-story">
        <div class="brand-text">
          <h2>闽韵文创</h2>
          <p>每一件文创，都是一段历史的回响。我们以馆藏文物为灵感，将八闽千年文明融入日常之美，让古老的文化以全新的姿态走进您的生活。</p>
        </div>
        <div class="brand-stats">
          <div class="stat-item">
            <div class="stat-num">50+</div>
            <div class="stat-label">文创产品</div>
          </div>
          <div class="stat-item">
            <div class="stat-num">10万+</div>
            <div class="stat-label">年度销量</div>
          </div>
          <div class="stat-item">
            <div class="stat-num">8大</div>
            <div class="stat-label">产品系列</div>
          </div>
        </div>
      </div>

      <!-- 分类筛选 -->
      <div class="filter-bar">
        <span
          class="filter-tag"
          :class="{ active: currentCategory === 'all' }"
          @click="currentCategory = 'all'"
        >全部</span>
        <span
          class="filter-tag"
          :class="{ active: currentCategory === cat }"
          v-for="cat in categories"
          :key="cat"
          @click="currentCategory = cat"
        >{{ cat }}</span>
      </div>

      <!-- 商品列表 -->
      <div class="goods-list">
        <div
          class="goods-card"
          :class="{ checked: item.checked }"
          v-for="(item, idx) in filteredList"
          :key="item.id"
          @click="toggleGoods(item.id)"
        >
          <div class="goods-img">
            <img :src="item.img" :alt="item.name">
            <span class="goods-badge" v-if="item.hot">HOT</span>
            <span class="goods-badge new" v-if="item.isNew">NEW</span>
          </div>
          <div class="goods-info">
            <span class="goods-cat">{{ item.category }}</span>
            <h4>{{ item.name }}</h4>
            <p class="goods-desc">{{ item.desc }}</p>
            <div class="goods-bottom">
              <span class="price">¥{{ item.price }}</span>
              <span class="add-cart" :class="{ added: item.checked }">
                {{ item.checked ? '✓ 已选' : '+ 选购' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 购物车底栏 -->
      <div class="cart-bar" v-if="checkedCount > 0">
        <div class="cart-info">
          <span class="cart-count">已选 <strong>{{ checkedCount }}</strong> 件</span>
          <span class="cart-total">合计：<strong>¥{{ totalPrice }}</strong></span>
        </div>
        <button class="cart-btn" @click="handlePay">去结算</button>
      </div>

      <!-- 空购物车提示 -->
      <div class="empty-cart-bar" v-else>
        <p>点击商品卡片即可选购，选购后底部出现结算栏</p>
      </div>

      <!-- 设计理念 -->
      <div class="design-section">
        <h3 class="section-title">设计理念</h3>
        <div class="design-grid">
          <div class="design-card" v-for="(item, idx) in designList" :key="idx">
            <div class="design-icon">{{ item.icon }}</div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const currentCategory = ref('all')
const categories = ['馆藏纹样', '闽越文化', '海丝主题', '书画艺术', '工艺传承']

const list = ref([
  { id: 1, img: '/images/cultural1.jpg', name: '青铜大铙纹样书签', price: '39', category: '馆藏纹样', desc: '取材商周青铜大铙兽面纹，黄铜质感书签', hot: true, isNew: false, checked: false },
  { id: 2, img: '/images/cultural2.jpg', name: '德化白瓷马克杯', price: '69', category: '工艺传承', desc: '德化白瓷工艺，釉色温润如玉', hot: true, isNew: false, checked: false },
  { id: 3, img: '/images/cultural3.jpg', name: '闽越文化帆布袋', price: '45', category: '闽越文化', desc: '闽越蛇图腾纹样，环保帆布材质', hot: false, isNew: false, checked: false },
  { id: 4, img: '/images/cultural4.jpg', name: '古画系列笔记本', price: '29', category: '书画艺术', desc: '馆藏古画封面，内页含文物插画', hot: false, isNew: true, checked: false },
  { id: 5, img: '/images/cultural5.jpg', name: '漆器工艺钥匙扣', price: '25', category: '工艺传承', desc: '脱胎漆器工艺，轻巧便携', hot: false, isNew: false, checked: false },
  { id: 6, img: '/images/cultural6.jpg', name: '馆藏纹样冰箱贴', price: '19', category: '馆藏纹样', desc: '六款经典纹样，磁吸设计', hot: true, isNew: false, checked: false },
  { id: 7, img: '/images/cultural7.jpg', name: '海丝主题明信片套装', price: '35', category: '海丝主题', desc: '10张海丝航线手绘明信片', hot: false, isNew: false, checked: false },
  { id: 8, img: '/images/cultural8.jpg', name: '闽都风华胶带', price: '12', category: '书画艺术', desc: '馆藏书法字迹，和纸材质', hot: false, isNew: true, checked: false },
  { id: 9, img: '/images/cultural9.jpg', name: '古建纹样手机壳', price: '49', category: '馆藏纹样', desc: '三坊七巷建筑纹样，多型号适配', hot: false, isNew: false, checked: false },
  { id: 10, img: '/images/cultural10.jpg', name: '博物馆纪念徽章', price: '22', category: '闽越文化', desc: '院徽设计，珐琅工艺', hot: false, isNew: true, checked: false },
  { id: 11, img: '/images/cultural1.jpg', name: '海丝帆影丝巾', price: '89', category: '海丝主题', desc: '古船帆影印花，桑蚕丝材质', hot: false, isNew: true, checked: false },
  { id: 12, img: '/images/cultural2.jpg', name: '建盏品茗杯', price: '79', category: '工艺传承', desc: '建窑兔毫釉色，手工拉坯', hot: true, isNew: false, checked: false }
])

const designList = ref([
  { icon: '🏛', title: '文物灵感', desc: '每一件产品均源自馆藏文物纹样与造型，经专业文博团队审定，确保文化内涵准确传达。' },
  { icon: '🎨', title: '原创设计', desc: '由专业设计团队二次创作，将传统元素与现代审美巧妙融合，让古老文化焕发新生。' },
  { icon: '🤝', title: '匠人合作', desc: '与福建非遗传承人、本地匠人深度合作，部分产品采用传统工艺手工制作，匠心独运。' },
  { icon: '🌿', title: '环保材质', desc: '优选环保材料，减少过度包装，以可持续理念守护文化遗产与自然环境的双重美好。' }
])

const filteredList = computed(() => {
  if (currentCategory.value === 'all') return list.value
  return list.value.filter(item => item.category === currentCategory.value)
})

const toggleGoods = (id) => {
  const item = list.value.find(g => g.id === id)
  if (item) item.checked = !item.checked
}

const checkedCount = computed(() => list.value.filter(i => i.checked).length)
const totalPrice = computed(() => {
  return list.value.reduce((sum, item) => {
    return item.checked ? sum + Number(item.price) : sum
  }, 0)
})

const handlePay = () => {
  if (totalPrice.value <= 0) {
    alert('请先选择文创商品！')
    return
  }
  const selectGoods = list.value.filter(item => item.checked)
  router.push({
    path: '/pay',
    query: {
      goods: JSON.stringify(selectGoods),
      total: totalPrice.value
    }
  })
}
</script>

<style scoped>
.page { background: #f8f9fa; }
.page-banner {
  width: 100%; height: 260px;
  background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 50%, #2a4a8a 100%);
  display: flex; align-items: center; justify-content: center;
  position: relative; overflow: hidden;
}
.page-banner::before {
  content: ''; position: absolute; width: 200%; height: 200%;
  background: radial-gradient(circle at 20% 80%, rgba(212,184,122,0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(212,184,122,0.1) 0%, transparent 50%);
}
.banner-overlay { text-align: center; color: #fff; position: relative; z-index: 1; }
.banner-overlay h1 { font-size: 42px; margin-bottom: 10px; letter-spacing: 6px; }
.banner-overlay p { font-size: 18px; opacity: 0.85; letter-spacing: 3px; }

.breadcrumb { margin: 20px 0; font-size: 14px; color: #666; }
.breadcrumb a { color: #0a2463; text-decoration: none; }
.breadcrumb span { margin: 0 6px; color: #999; }
.cur { color: #333; }

/* 品牌故事 */
.brand-story {
  display: flex; gap: 50px; align-items: center;
  margin-bottom: 40px; padding: 40px;
  background: linear-gradient(135deg, #0a2463 0%, #1a3a7a 100%);
  border-radius: 12px; color: #fff;
}
.brand-text { flex: 1; }
.brand-text h2 {
  font-size: 32px; margin-bottom: 15px;
  background: linear-gradient(to right, #d4b87a, #f0d99a);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.brand-text p { font-size: 16px; line-height: 2; opacity: 0.9; }
.brand-stats { display: flex; gap: 40px; }
.stat-item { text-align: center; }
.stat-num { font-size: 36px; font-weight: bold; color: #d4b87a; margin-bottom: 6px; }
.stat-label { font-size: 14px; opacity: 0.8; }

/* 分类筛选 */
.filter-bar {
  display: flex; gap: 12px; margin-bottom: 30px;
  flex-wrap: wrap;
}
.filter-tag {
  padding: 8px 22px; background: #fff; color: #555;
  border-radius: 25px; font-size: 15px; cursor: pointer;
  box-shadow: 0 1px 6px rgba(0,0,0,0.06);
  transition: all 0.3s; border: 2px solid transparent;
}
.filter-tag:hover { border-color: #d4b87a; }
.filter-tag.active {
  background: #0a2463; color: #fff;
  border-color: #0a2463;
}

/* 商品列表 */
.goods-list {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 25px; margin-bottom: 100px;
}
.goods-card {
  background: #fff; border-radius: 10px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  cursor: pointer; transition: all 0.3s;
  border: 2px solid transparent;
}
.goods-card:hover { transform: translateY(-6px); box-shadow: 0 8px 25px rgba(0,0,0,0.12); }
.goods-card.checked { border-color: #0a2463; }
.goods-card.checked .goods-img img { transform: scale(1.05); }
.goods-img {
  height: 200px; overflow: hidden; position: relative;
}
.goods-img img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform 0.5s;
}
.goods-badge {
  position: absolute; top: 10px; left: 10px;
  padding: 3px 10px; background: #c81623; color: #fff;
  border-radius: 4px; font-size: 11px; font-weight: bold;
}
.goods-badge.new { background: #0a2463; }
.goods-info { padding: 15px; }
.goods-cat {
  font-size: 12px; color: #d4b87a; font-weight: bold;
  display: inline-block; margin-bottom: 6px;
}
.goods-info h4 { font-size: 16px; color: #333; margin: 0 0 6px; }
.goods-desc { font-size: 13px; color: #999; line-height: 1.5; margin: 0 0 12px; }
.goods-bottom {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 10px; border-top: 1px solid #f5f5f5;
}
.price { color: #c81623; font-size: 18px; font-weight: bold; }
.add-cart {
  padding: 4px 14px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 13px; font-weight: bold;
  transition: all 0.3s;
}
.add-cart.added { background: #0a2463; color: #fff; }

/* 购物车底栏 */
.cart-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 16px 0;
  box-shadow: 0 -4px 20px rgba(0,0,0,0.12);
  z-index: 100; display: flex; justify-content: center;
}
.cart-bar .container {
  display: flex; justify-content: space-between; align-items: center;
  width: 1200px; max-width: 90%;
}
.cart-info { display: flex; gap: 30px; align-items: center; }
.cart-count { font-size: 15px; color: #555; }
.cart-count strong { color: #0a2463; font-size: 20px; }
.cart-total { font-size: 16px; color: #333; }
.cart-total strong { color: #c81623; font-size: 24px; }
.cart-btn {
  padding: 12px 40px; background: linear-gradient(135deg, #0a2463, #1a3a7a);
  color: #fff; border: none; border-radius: 25px;
  font-size: 16px; cursor: pointer; transition: transform 0.2s;
}
.cart-btn:hover { transform: scale(1.05); }

/* 空购物车提示 */
.empty-cart-bar {
  text-align: center; padding: 20px;
  background: #fff; border-radius: 8px; margin-bottom: 40px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.empty-cart-bar p { font-size: 14px; color: #999; }

/* 设计理念 */
.design-section {
  margin-bottom: 50px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.design-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
}
.design-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a; transition: transform 0.3s;
}
.design-card:hover { transform: translateY(-5px); }
.design-icon { font-size: 36px; margin-bottom: 12px; }
.design-card h4 { font-size: 17px; color: #0a2463; margin-bottom: 10px; }
.design-card p { font-size: 14px; line-height: 1.8; color: #555; }

@media (max-width: 768px) {
  .brand-story { flex-direction: column; gap: 25px; padding: 25px; }
  .brand-stats { gap: 25px; }
  .goods-list { grid-template-columns: repeat(2, 1fr); }
  .design-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
