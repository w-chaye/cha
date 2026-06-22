<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>研究成果</h1>
        <p>深耕学术 · 硕果累累</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/research">学术动态</router-link>
        <span>/</span>
        <span class="cur">研究成果</span>
      </div>

      <div class="intro-block">
        <p>我院科研团队长期开展文物研究、考古整理、地方历史文化研究工作，先后出版多部专著、发表大量学术论文，多项课题获得省级以上奖项。以下为近年来部分代表性研究成果。</p>
      </div>

      <div class="paper-list">
        <div class="paper-card" v-for="(item, idx) in paperList" :key="idx">
          <div class="paper-num">{{ String(idx + 1).padStart(2, '0') }}</div>
          <div class="paper-content">
            <h3>{{ item.title }}</h3>
            <p class="paper-meta">{{ item.author }} · {{ item.journal }} · {{ item.year }}</p>
            <p class="paper-abstract">{{ item.abstract }}</p>
            <router-link class="paper-btn" :to="`/academic/paper/${idx + 1}`">查看全文</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const paperList = ref([
  {
    title: '闽越文化与中原文化的交流融合——以福建出土青铜器为中心',
    author: '李研究员、王研究员', journal: '福建文博', year: '2024',
    abstract: '本文以福建多地出土商周至汉代青铜器为研究对象，结合器型、纹饰、铸造工艺展开分析，梳理闽越部族与中原地区的文化往来脉络，论证福建古代文化多元融合的发展特征。'
  },
  {
    title: '德化白瓷海外外销历史与文化影响研究',
    author: '陈文博、林文博', journal: '中国陶瓷研究', year: '2024',
    abstract: '德化白瓷是福建传统名瓷，明清时期大量远销海外。本文梳理其外销路线、贸易规模，探究其在海外市场的传播过程，以及对世界各地陶瓷工艺、审美文化带来的深远影响。'
  },
  {
    title: '福建宋元时期海丝贸易港口考古研究',
    author: '张考古、赵考古', journal: '考古学报', year: '2023',
    abstract: '基于泉州、福州等地港口遗址考古发掘资料，系统分析宋元时期福建海丝贸易港口的布局、功能与贸易网络，揭示福建在古代海上丝绸之路中的核心地位。'
  },
  {
    title: '闽台传统民居建筑比较研究',
    author: '刘建筑、黄建筑', journal: '建筑史', year: '2023',
    abstract: '从建筑形制、空间布局、装饰艺术等方面对闽台传统民居进行系统比较，论证两岸民居建筑同源异流的发展脉络，为两岸文化遗产保护提供学术参考。'
  }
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

.intro-block { margin-bottom: 40px; }
.intro-block p { font-size: 16px; line-height: 2; color: #444; text-indent: 2em; }

.paper-list { display: flex; flex-direction: column; gap: 25px; }
.paper-card {
  background: #fff; border-radius: 8px; padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); display: flex; gap: 20px;
}
.paper-num {
  font-size: 36px; color: #d4b87a; font-weight: bold;
  flex-shrink: 0; min-width: 45px; line-height: 1;
}
.paper-content { flex: 1; }
.paper-content h3 { font-size: 20px; color: #0a2463; margin-bottom: 8px; }
.paper-meta { font-size: 14px; color: #999; margin-bottom: 10px; }
.paper-abstract { font-size: 15px; line-height: 1.8; color: #555; margin-bottom: 15px; text-indent: 2em; }
.paper-btn {
  display: inline-block; padding: 6px 18px; background: #0a2463;
  color: #fff; border-radius: 4px; text-decoration: none; font-size: 14px;
}
.paper-btn:hover { background: #081d4f; }
</style>
