<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>文博期刊</h1>
        <p>学术阵地 · 研究交流</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/research">学术动态</router-link>
        <span>/</span>
        <span class="cur">文博期刊</span>
      </div>

      <div class="journal-hero">
        <div class="journal-cover">
          <div class="cover-box">
            <h2>福建文博</h2>
            <p>FUJIAN CULTURAL RELICS</p>
          </div>
        </div>
        <div class="journal-intro">
          <h3>《福建文博》</h3>
          <p class="journal-type">省级权威文博专业期刊</p>
          <p>《福建文博》创刊于1973年，是福建省内最具权威性的文博专业学术期刊，收录考古发掘报告、文物研究论文、博物馆学探讨、文化遗产保护等学术成果，面向全国文博行业从业者、历史文化研究者征稿与交流。</p>
          <p>期刊为季刊，每年出版4期，已被中国知网、万方数据、维普网等多家学术数据库全文收录，是文博领域重要的学术交流平台。</p>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">主要栏目</h3>
        <div class="column-grid">
          <div class="column-item" v-for="(item, idx) in columns" :key="idx">
            <h4>{{ item.name }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="section-title">投稿须知</h3>
        <p>来稿应具有原创性、学术性，字数以5000-10000字为宜。投稿请发送至编辑部邮箱，并在邮件标题注明"投稿+论文题目"。稿件经专家匿名评审后择优录用，一经刊发即付稿酬。详细投稿要求请参阅期刊内页征稿启事。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const columns = ref([
  { name: '考古发现', desc: '刊发省内最新考古发掘报告与重要发现。' },
  { name: '文物研究', desc: '深度研究馆藏文物，探讨历史价值与艺术价值。' },
  { name: '博物馆学', desc: '探讨博物馆管理、展览策划、公众服务等议题。' },
  { name: '遗产保护', desc: '关注文化遗产保护技术与实践案例。' },
  { name: '地方史志', desc: '研究福建地方历史与文化传承。' },
  { name: '书评简讯', desc: '学术书评及文博行业资讯动态。' }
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

.journal-hero {
  display: flex; gap: 40px; align-items: flex-start;
  margin-bottom: 50px;
}
.journal-cover {
  width: 220px; flex-shrink: 0;
}
.cover-box {
  width: 220px; height: 300px; background: #0a2463;
  border-radius: 4px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; color: #fff;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}
.cover-box h2 { font-size: 28px; margin-bottom: 8px; letter-spacing: 4px; }
.cover-box p { font-size: 12px; opacity: 0.7; letter-spacing: 1px; }
.journal-intro { flex: 1; }
.journal-intro h3 { font-size: 28px; color: #0a2463; margin-bottom: 6px; }
.journal-type { font-size: 15px; color: #d4b87a; margin-bottom: 15px; }
.journal-intro p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; margin-bottom: 14px; }

.detail-section {
  background: #fff; border-radius: 8px; padding: 35px 40px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 30px;
}
.section-title {
  font-size: 22px; color: #0a2463; margin-bottom: 25px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.column-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
}
.column-item {
  padding: 15px; background: #f8f9fa; border-radius: 6px;
  border-left: 3px solid #d4b87a;
}
.column-item h4 { font-size: 16px; color: #0a2463; margin-bottom: 6px; }
.column-item p { font-size: 14px; line-height: 1.6; color: #555; }
.detail-section p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

@media (max-width: 768px) {
  .journal-hero { flex-direction: column; align-items: center; }
  .column-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
