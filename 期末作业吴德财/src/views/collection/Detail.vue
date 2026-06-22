<template>
  <div class="page-container">
    <Banner title="文物详情" subTitle="了解八闽文物背后的故事" imgUrl="/images/banner_collection.jpg" />
    <div class="container">
      <div class="detail-box">
        <img :src="item.img" alt="文物图片" class="detail-img">
        <div class="detail-info">
          <h1>{{ item.name }}</h1>
          <p class="era">年代：{{ item.era }}</p>
          <p class="desc">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Banner from '@/components/PageBanner.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id

// 模拟文物数据，后续可以替换成真实内容
const mockData = {
  1: {
    name: '馆藏文物 1号',
    era: '宋代',
    img: '/images/c1.jpg',
    desc: '这是一件宋代的陶瓷精品，器型端庄，纹饰精美，体现了当时高超的制瓷工艺。'
  },
  2: {
    name: '馆藏文物 2号',
    era: '明代',
    img: '/images/c2.jpg',
    desc: '明代德化窑白瓷作品，釉色温润如象牙，人物造型生动传神，是白瓷中的代表作。'
  }
}

const item = mockData[id] || mockData[1]
</script>

<style scoped>
.page-container {
  background: #f5f5f5;
}
.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.detail-box {
  display: flex;
  gap: 40px;
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 3px 15px rgba(0,0,0,0.1);
}
.detail-img {
  width: 400px;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}
.detail-info h1 {
  color: #0a2463;
  margin-bottom: 10px;
}
.era {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
}
.desc {
  line-height: 2;
  color: #333;
}
</style>