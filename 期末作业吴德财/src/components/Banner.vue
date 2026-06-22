<template>
  <div class="banner">
    <div class="banner-box">
      <div class="banner-list" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
        <div class="banner-item" v-for="(item, idx) in bannerList" :key="idx">
          <img :src="item.src" alt="轮播图">
        </div>
      </div>
      <button class="btn prev" @click="prev">‹</button>
      <button class="btn next" @click="next">›</button>
      <div class="dots">
        <span 
          class="dot" 
          :class="{ active: currentIndex === idx }"
          v-for="(item, idx) in bannerList" 
          :key="idx"
          @click="switchIndex(idx)"
        ></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// 10张轮播图
const bannerList = ref([
  { src: '/images/banner1.jpg' },
  { src: '/images/banner2.jpg' },
  { src: '/images/banner3.jpg' },
  { src: '/images/banner4.jpg' },
  { src: '/images/banner5.jpg' },
  { src: '/images/banner6.jpg' },
  { src: '/images/banner7.jpg' },
  { src: '/images/banner8.jpg' },
  { src: '/images/banner9.jpg' },
  { src: '/images/banner10.jpg' }
])

const currentIndex = ref(0)
const total = bannerList.value.length
let timer = null

// 上一张
const prev = () => {
  currentIndex.value--
  if (currentIndex.value < 0) currentIndex.value = total - 1
}
// 下一张
const next = () => {
  currentIndex.value++
  if (currentIndex.value >= total) currentIndex.value = 0
}
// 点击指示器切换
const switchIndex = (idx) => {
  currentIndex.value = idx
}

// 自动轮播
onMounted(() => {
  timer = setInterval(next, 4000)
})
onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.banner {
  width: 100%;
  overflow: hidden;
}
/* 固定宽高 1920*500，图片不会拉伸挤压 */
.banner-box {
  width: 100%;
  height: 500px;
  overflow: hidden;
  position: relative;
}
.banner-list {
  display: flex;
  height: 100%;
  transition: transform 0.6s ease;
}
.banner-item {
  flex-shrink: 0;
  width: 100%;
  height: 500px;
}
.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 保持比例，裁剪多余部分，不变形 */
  display: block;
}
.btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(0,0,0,0.4);
  color: #fff;
  border: none;
  font-size: 26px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
}
.prev { left: 30px; }
.next { right: 30px; }
.dots {
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
}
.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
}
.dot.active {
  background: #d4b87a;
}
</style>