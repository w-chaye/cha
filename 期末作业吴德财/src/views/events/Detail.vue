<template>
  <div>
    <PageBanner 
      title="展览详情" 
      subTitle="了解展览的详细信息"
      imgUrl="/images/banner_events.jpg"
    />
    <div class="page-container">
      <h1>“山海交响”——福建当代艺术展</h1>
      <p class="meta">展览时间：2024-07-01 至 2024-09-30 | 地点：1号展厅</p>
      <div class="divider"></div>
      <div class="content">
        <p>本次展览汇集了福建当代艺术家的百余件作品，涵盖绘画、雕塑、装置等多种形式，展现了福建艺术界的多元风貌。</p>
        <p>展览以“山海交响”为主题，将福建的山海风光与人文精神融入艺术创作，让观众在艺术中感受福建的独特魅力。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import PageBanner from '@/components/PageBanner.vue'
</script>

<style scoped>
.page-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 60px 20px;
}
h1 {
  color: #0a2463;
  text-align: center;
}
.meta {
  text-align: center;
  color: #666;
  margin-bottom: 20px;
}
.divider {
  width: 100%;
  height: 2px;
  background: #d4b87a;
  margin: 20px 0 40px;
}
.content p {
  line-height: 2;
  color: #333;
  margin-bottom: 15px;
}
</style>