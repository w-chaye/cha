<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>数字展馆</h1>
        <p>云端畅游 · 触手可及</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/permanent">陈列展览</router-link>
        <span>/</span>
        <span class="cur">数字展馆</span>
      </div>

      <div class="digital-intro">
        <p>数字展馆依托720°全景技术、三维建模及虚拟现实技术，线上还原展厅实景，让您足不出户即可畅游博物馆。包含全景漫游、文物三维展示、线上专题展等数字化体验内容，打破时空限制，随时开启文化之旅。</p>
      </div>

      <div class="feature-grid">
        <div class="feature-card" v-for="(item, idx) in features" :key="idx">
          <div class="feature-icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>

      <div class="online-exhibits">
        <h3 class="section-title">线上专题展</h3>
        <div class="online-grid">
          <div class="online-card" v-for="(item, idx) in onlineList" :key="idx">
            <div class="online-img">
              <img :src="item.img" :alt="item.name">
            </div>
            <div class="online-info">
              <h4>{{ item.name }}</h4>
              <p>{{ item.desc }}</p>
              <a href="https://www.fjbwy.com/home" target="_blank" class="view-btn">进入观展</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const features = ref([
  { icon: '🌐', title: '全景漫游', desc: '720°全景技术还原展厅实景，支持自由缩放、旋转，身临其境般参观每个角落。' },
  { icon: '🔮', title: '文物三维展示', desc: '高精度三维建模，可360°旋转查看文物细节，放大观察纹饰工艺，比现场更清晰。' },
  { icon: '📚', title: '线上专题展', desc: '精心策划的线上专题展览，以多媒体形式深度解读文物故事，随时随地免费参观。' },
  { icon: '🎙', title: '云端讲解', desc: '专业讲解员录制语音导览，配合图文展板，线上参观同样有温度、有深度。' }
])
const onlineList = ref([
  { img: '/images/c1.jpg', name: '福建古代文明之光·线上展', desc: '常设展全馆数字化呈现，足不出户纵览八闽千年文明。' },
  { img: '/images/c2.jpg', name: '海丝记忆·数字特展', desc: '海上丝绸之路专题线上展，沉浸式体验千年航海贸易。' },
  { img: '/images/c3.jpg', name: '闽越遗珍·三维文物库', desc: '精选馆藏精品三维展示，旋转放大看遍文物每个细节。' }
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

.digital-intro { margin-bottom: 40px; }
.digital-intro p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

.feature-grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 25px;
  margin-bottom: 50px;
}
.feature-card {
  background: #fff; border-radius: 8px; padding: 25px;
  text-align: center; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  border-top: 3px solid #d4b87a; transition: transform 0.3s;
}
.feature-card:hover { transform: translateY(-5px); }
.feature-icon { font-size: 40px; margin-bottom: 12px; }
.feature-card h3 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.feature-card p { font-size: 14px; line-height: 1.8; color: #555; }

.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.online-grid { display: flex; flex-direction: column; gap: 20px; }
.online-card {
  background: #fff; border-radius: 8px; overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex;
}
.online-img { width: 250px; flex-shrink: 0; }
.online-img img { width: 100%; height: 100%; object-fit: cover; }
.online-info { flex: 1; padding: 25px; }
.online-info h4 { font-size: 18px; color: #0a2463; margin-bottom: 10px; }
.online-info p { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 15px; }
.view-btn {
  display: inline-block; padding: 6px 20px; background: #0a2463;
  color: #fff; border-radius: 4px; text-decoration: none; font-size: 14px;
}
.view-btn:hover { background: #081d4f; }

@media (max-width: 768px) {
  .feature-grid { grid-template-columns: repeat(2, 1fr); }
  .online-card { flex-direction: column; }
  .online-img { width: 100%; height: 180px; }
}
</style>
