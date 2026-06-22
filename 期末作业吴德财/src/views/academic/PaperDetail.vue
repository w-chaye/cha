<template>
  <div class="page">
    <div class="page-banner">
      <div class="banner-overlay">
        <h1>论文详情</h1>
        <p>学术成果 · 深度研读</p>
      </div>
    </div>
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/research">学术动态</router-link>
        <span>/</span>
        <router-link to="/academic/paper">研究成果</router-link>
        <span>/</span>
        <span class="cur">论文详情</span>
      </div>

      <div class="paper-detail">
        <h1 class="detail-title">{{ paper.title }}</h1>
        <div class="detail-meta">
          <span>作者：{{ paper.author }}</span>
          <span>来源：{{ paper.journal }}</span>
          <span>年份：{{ paper.year }}</span>
        </div>

        <div class="detail-section">
          <h3 class="section-title">摘要</h3>
          <p>{{ paper.abstract }}</p>
        </div>

        <div class="detail-section">
          <h3 class="section-title">关键词</h3>
          <div class="keyword-list">
            <span v-for="(kw, idx) in paper.keywords" :key="idx">{{ kw }}</span>
          </div>
        </div>

        <div class="detail-section">
          <h3 class="section-title">正文节选</h3>
          <p v-for="(para, idx) in paper.content" :key="idx">{{ para }}</p>
        </div>

        <div class="back-box">
          <router-link to="/academic/paper" class="back">← 返回论文列表</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()

const papers = {
  1: {
    title: '闽越文化与中原文化的交流融合——以福建出土青铜器为中心',
    author: '李研究员、王研究员', journal: '福建文博', year: '2024',
    abstract: '本文以福建多地出土商周至汉代青铜器为研究对象，结合器型、纹饰、铸造工艺展开分析，梳理闽越部族与中原地区的文化往来脉络，论证福建古代文化多元融合的发展特征。研究发现，福建青铜器既有中原文化的影响痕迹，也保留了鲜明的地方特色，体现了闽越先民在吸收外来文化的同时，创造性发展出独特的地域文化体系。',
    keywords: ['闽越文化', '青铜器', '中原文化', '文化融合', '福建考古'],
    content: [
      '福建地处东南沿海，自古便是多元文化交汇之地。商周时期，中原青铜文明逐步向南方传播，与当地土著文化碰撞融合，催生了独具特色的闽越青铜文化。本文基于近年福建多地出土的青铜器资料，从器型分类、纹饰分析、铸造工艺等角度展开系统研究。',
      '从器型来看，福建出土青铜器以兵器（铜矛、铜剑）和乐器（大铙）为主，礼器相对较少，这与中原以鼎、簋为核心的礼器体系形成鲜明对比，反映出闽越社会在礼制方面与中原的差异。但部分器物在形制上与中原同类器高度相似，说明存在直接的文化传播路径。',
      '纹饰方面，福建青铜器兼具中原云雷纹、兽面纹与本地几何纹、蛇纹，体现了双重文化传统的交融。铸造工艺上以石范铸造为主，与中原的陶范铸造体系有所不同，显示出独立发展的技术传统。',
      '综合分析表明，福建古代青铜文化是在本地传统基础上，吸收中原文化元素后形成的复合型文化体系。这一发现对于理解中华文明多元一体格局的形成过程具有重要的学术价值。'
    ]
  },
  2: {
    title: '德化白瓷海外外销历史与文化影响研究',
    author: '陈文博、林文博', journal: '中国陶瓷研究', year: '2024',
    abstract: '德化白瓷是福建传统名瓷，明清时期大量远销海外。本文梳理其外销路线、贸易规模，探究其在海外市场的传播过程，以及对世界各地陶瓷工艺、审美文化带来的深远影响。',
    keywords: ['德化白瓷', '外销瓷', '海上丝绸之路', '文化影响', '陶瓷贸易'],
    content: [
      '德化白瓷始烧于宋代，至明代达到鼎盛，其釉色温润如玉、胎质细腻洁白，被欧洲人誉为"中国白"（Blanc de Chine）。明清时期，德化白瓷经由泉州、厦门等港口，通过海上丝绸之路大量外销至东南亚、欧洲等地。',
      '本文基于考古出土资料与海外收藏记录，系统梳理德化白瓷的外销路线与贸易规模。研究发现，德化白瓷在17-18世纪对欧贸易中占据重要地位，其观音像、梅花杯等经典器型深受欧洲贵族与教会青睐，成为东方文化西传的重要载体。',
      '德化白瓷的海外传播不仅促进了贸易繁荣，更对各地陶瓷工艺产生了深远影响。欧洲多个窑口曾仿制德化白瓷，推动了当地制瓷技术的进步。同时，德化白瓷所代表的东方审美理念，对欧洲洛可可艺术风格的形成也产生了一定启发作用。'
    ]
  }
}

const id = computed(() => route.params.id || '1')
const paper = computed(() => papers[id.value] || papers[1])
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

.paper-detail {
  background: #fff; border-radius: 8px; padding: 50px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.1);
}
.detail-title {
  font-size: 28px; color: #0a2463; text-align: center;
  margin-bottom: 20px; line-height: 1.5;
}
.detail-meta {
  text-align: center; color: #999; font-size: 15px;
  padding-bottom: 20px; border-bottom: 1px solid #eee; margin-bottom: 30px;
}
.detail-meta span { margin: 0 15px; }

.detail-section { margin-bottom: 35px; }
.section-title {
  font-size: 20px; color: #0a2463; margin-bottom: 18px;
  border-left: 4px solid #d4b87a; padding-left: 14px;
}
.detail-section p {
  font-size: 16px; line-height: 2.2; color: #333;
  text-indent: 2em; margin-bottom: 14px;
}

.keyword-list { display: flex; flex-wrap: wrap; gap: 10px; }
.keyword-list span {
  padding: 5px 15px; background: #f0f4ff; color: #0a2463;
  border-radius: 20px; font-size: 14px;
}

.back-box { margin-top: 40px; text-align: center; }
.back {
  display: inline-block; padding: 10px 25px; background: #0a2463;
  color: #fff; text-decoration: none; border-radius: 4px;
}
.back:hover { background: #081d4f; }
</style>
