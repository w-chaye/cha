<template>
  <div>
    <PageBanner 
      title="新闻详情" 
      subTitle="了解最新馆内动态"
      imgUrl="/images/banner_news.jpg"
    />
    <div class="page-container">
      <h1>新闻标题示例</h1>
      <p class="meta">发布时间：2024-06-15 | 来源：福建博物院官网</p>
      <div class="divider"></div>
      <div class="content">
        <p>这里是新闻的正文内容，你可以在这里填充真实的新闻文字、段落和配图。</p>
        <p>新闻正文示例段落，介绍活动背景、详情和意义。</p>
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