<template>
  <div>
    <PageBanner 
      title="新闻资讯" 
      subTitle="了解最新馆内动态"
      imgUrl="/images/banner_news.jpg"
    />
    <div class="page-container">
      <div class="news-list">
        <div class="news-item" v-for="(item, idx) in newsList" :key="idx">
          <span class="date">{{ item.date }}</span>
          <router-link to="/news/detail" class="title">{{ item.title }}</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PageBanner from '@/components/PageBanner.vue'
import { ref } from 'vue'

const newsList = ref([
  { date: '2024-06-15', title: '福建博物院荣获“全国最具创新力博物馆”称号' },
  { date: '2024-06-10', title: '我院“福航天下”展览荣获全国博物馆十大陈列展览精品奖' },
  { date: '2024-06-05', title: '“文脉传承——福建书画精品展”在京开幕' },
  { date: '2024-05-30', title: '“5·18国际博物馆日”系列活动顺利举办' },
  { date: '2024-05-25', title: '福建博物院与多地文博机构开展学术交流' }
])
</script>

<style scoped>
.page-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.news-list {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
}
.news-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px dotted #eee;
}
.date {
  color: #666;
  font-size: 14px;
  min-width: 120px;
}
.title {
  color: #333;
  font-size: 16px;
  flex-grow: 1;
  margin-left: 20px;
  text-decoration: none;
}
.title:hover {
  color: #d4b87a;
}
</style>