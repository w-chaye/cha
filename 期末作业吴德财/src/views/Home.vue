<template>
  <div class="home">
    <!-- 顶部轮播 -->
    <Banner />

    <div class="container">
      <!-- 馆藏精品展示 -->
      <section class="exhibit-section">
        <h2 class="page-title">馆藏精品展示</h2>
        <p class="page-desc">甄选历代珍贵文物，领略八闽千年文脉</p>

        <div class="exhibit-grid">
          <div class="exhibit-card" v-for="(item, idx) in exhibitList" :key="idx">
            <img :src="item.src" alt="展品">
            <div class="card-name">{{ item.name }}</div>
          </div>
        </div>
      </section>

      <!-- 新闻资讯 -->
      <section class="news-section">
        <h2 class="section-title">
          <span>新闻资讯</span>
          <router-link to="/news" class="more-link">更多 >></router-link>
        </h2>
        <div class="news-list">
          <div class="news-item" v-for="(item, idx) in newsList" :key="idx">
            <span class="news-date">{{ item.date }}</span>
            <router-link to="/news/detail" class="news-title">{{ item.title }}</router-link>
          </div>
        </div>
      </section>

      <!-- 展览预告 -->
      <section class="event-section">
        <h2 class="section-title">
          <span>展览预告</span>
          <router-link to="/events" class="more-link">更多 >></router-link>
        </h2>
        <div class="event-grid">
          <div class="event-card" v-for="(item, idx) in eventList" :key="idx">
            <img :src="item.src" alt="展览海报">
            <div class="event-info">
              <h3 class="event-title">{{ item.title }}</h3>
              <p class="event-date">时间: {{ item.date }}</p>
              <p class="event-location">地点: {{ item.location }}</p>
              <router-link to="/events/detail" class="view-details">查看详情</router-link>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import Banner from '../components/Banner.vue'
import { ref } from 'vue'

// 21张展品图 c1 ~ c21
const exhibitList = ref([])
for (let i = 1; i <= 21; i++) {
  exhibitList.value.push({
    src: `/images/c${i}.jpg`,
    name: `馆藏文物 ${i}号`
  })
}

// 新闻资讯列表 (模拟数据)
const newsList = ref([
  { date: '2024-06-15', title: '福建博物院荣获“全国最具创新力博物馆”称号' },
  { date: '2024-06-10', title: '我院“福航天下”展览荣获全国博物馆十大陈列展览精品奖' },
  { date: '2024-06-05', title: '“文脉传承——福建书画精品展”在京开幕' },
  { date: '2024-05-30', title: '我院举办“5·18国际博物馆日”系列活动' },
  { date: '2024-05-25', title: '福建博物院与台湾故宫博物院开展学术交流' }
])

// 展览预告列表 (模拟数据)
const eventList = ref([
  {
    src: '/images/c1.jpg', // 可替换为专门的展览海报图
    title: '“山海交响”——福建当代艺术展',
    date: '2024-07-01 至 2024-09-30',
    location: '1号展厅'
  },
  {
    src: '/images/c2.jpg',
    title: '“丝路帆远”——海上丝绸之路文物特展',
    date: '2024-08-15 至 2024-11-15',
    location: '2号展厅'
  },
  {
    src: '/images/c3.jpg',
    title: '“闽都华章”——福州历史文化展',
    date: '2024-06-20 至 2024-10-20',
    location: '3号展厅'
  }
])
</script>

<style scoped>
/* 馆藏精品样式 (略作调整) */
.exhibit-section {
  margin-bottom: 60px;
}
.exhibit-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 35px;
}
.exhibit-card {
  background: #fff;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s;
}
.exhibit-card:hover {
  transform: translateY(-8px);
}
.exhibit-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}
.card-name {
  padding: 18px;
  text-align: center;
  font-size: 16px;
  color: #0a2463;
  font-weight: 500;
}

/* 新闻资讯样式 */
.news-section {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  margin-bottom: 60px;
}
.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 28px;
  color: #0a2463;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #d4b87a;
}
.more-link {
  font-size: 16px;
  color: #d4b87a;
}
.more-link:hover {
  text-decoration: underline;
}
.news-list {
  line-height: 2.5;
}
.news-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px dotted #eee;
}
.news-date {
  color: #666;
  font-size: 14px;
  min-width: 120px;
}
.news-title {
  color: #333;
  font-size: 16px;
  flex-grow: 1;
  margin-left: 20px;
  text-align: left;
}
.news-title:hover {
  color: #d4b87a;
}

/* 展览预告样式 */
.event-section {
  margin-bottom: 60px;
}
.event-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}
.event-card {
  background: #fff;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  transition: transform 0.3s;
}
.event-card:hover {
  transform: translateY(-8px);
}
.event-card img {
  width: 150px;
  height: 150px;
  object-fit: cover;
  display: block;
}
.event-info {
  padding: 20px;
  flex-grow: 1;
}
.event-title {
  font-size: 18px;
  color: #0a2463;
  margin-bottom: 10px;
}
.event-date, .event-location {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}
.view-details {
  display: inline-block;
  margin-top: 10px;
  padding: 6px 15px;
  background-color: #d4b87a;
  color: #0a2463 !important;
  border-radius: 4px;
  font-size: 14px;
  text-decoration: none;
}
.view-details:hover {
  background-color: #c1a56b;
}
</style>