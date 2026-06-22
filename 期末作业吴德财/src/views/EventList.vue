<template>
  <div class="event-list-page">
    <div class="container">
      <h2 class="page-title">展览预告</h2>
      <p class="page-desc">最新展览、临时特展、常设展览信息汇总</p>

      <div class="event-card-list">
        <div class="event-item" v-for="(item, idx) in eventData" :key="idx">
          <img :src="item.img" alt="展览海报">
          <div class="event-text">
            <h3 class="event-name">{{ item.name }}</h3>
            <p class="event-time">展览时间：{{ item.time }}</p>
            <p class="event-place">展览地点：{{ item.place }}</p>
            <p class="event-desc">{{ item.desc }}</p>
            <router-link :to="'/events/detail'" class="look-detail">查看详情</router-link>
          </div>
        </div>
      </div>

      <div class="pagination">
        <button class="page-btn" disabled>上一页</button>
        <button class="page-btn active">1</button>
        <button class="page-btn">2</button>
        <button class="page-btn">下一页</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const eventData = ref([
  {
    img: '/images/c1.jpg',
    name: '“山海交响”——福建当代艺术展',
    time: '2024-07-01 至 2024-09-30',
    place: '一号展厅',
    desc: '本次展览汇聚省内多位知名艺术家作品，涵盖绘画、雕塑、装置艺术等多种形式，展现福建山海相融的地域特色与当代艺术活力。'
  },
  {
    img: '/images/c2.jpg',
    name: '“丝路帆远”——海上丝绸之路文物特展',
    time: '2024-08-15 至 2024-11-15',
    place: '二号展厅',
    desc: '展出数百件外销瓷、贸易器物、航海相关文物，还原福建作为海上丝绸之路核心区的千年商贸历史与文化交流历程。'
  },
  {
    img: '/images/c3.jpg',
    name: '“闽都华章”——福州历史文化展',
    time: '2024-06-20 至 2024-10-20',
    place: '三号展厅',
    desc: '以时间为脉络，梳理福州从古至今的城市发展、民俗文化、名人轶事，全方位展示闽都千年风采。'
  },
  {
    img: '/images/c4.jpg',
    name: '福建漆器艺术专题展',
    time: '常设展览',
    place: '四号展厅',
    desc: '福州脱胎漆器为国家级非物质文化遗产，本次展览展出明清至近现代漆器精品，展示传统工艺的精湛技艺与传承发展。'
  }
])
</script>

<style scoped>
.event-list-page {
  padding: 50px 0;
}
.page-title {
  text-align: center;
  font-size: 36px;
  color: #0a2463;
  margin-bottom: 10px;
}
.page-desc {
  text-align: center;
  font-size: 18px;
  color: #666;
  margin-bottom: 50px;
}
.event-card-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
}
.event-item {
  background: #fff;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  padding: 25px;
  gap: 30px;
}
.event-item img {
  width: 280px;
  height: 210px;
  object-fit: cover;
  border-radius: 6px;
}
.event-text {
  flex: 1;
}
.event-name {
  font-size: 22px;
  color: #0a2463;
  margin-bottom: 15px;
}
.event-time, .event-place {
  font-size: 15px;
  color: #666;
  margin-bottom: 8px;
}
.event-desc {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
  margin: 15px 0 20px;
}
.look-detail {
  display: inline-block;
  padding: 8px 20px;
  background: #d4b87a;
  color: #0a2463;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
}
.look-detail:hover {
  background: #c1a56b;
}
.pagination {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 60px;
}
.page-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: #fff;
  color: #666;
  border-radius: 4px;
  cursor: pointer;
}
.page-btn.active {
  background: #0a2463;
  color: #fff;
  border-color: #0a2463;
}
.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>