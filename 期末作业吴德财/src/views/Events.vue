<template>
  <div>
    <PageBanner 
      title="展览预告" 
      subTitle="提前了解即将开展的展览活动"
      imgUrl="/images/banner_events.jpg"
    />
    <div class="page-container">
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
    </div>
  </div>
</template>

<script setup>
import PageBanner from '@/components/PageBanner.vue'
import { ref } from 'vue'

const eventList = ref([
  {
    src: '/images/c1.jpg',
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
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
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
  color: #0a2463;
  border-radius: 4px;
  font-size: 14px;
  text-decoration: none;
}
.view-details:hover {
  background-color: #c1a56b;
}
</style>