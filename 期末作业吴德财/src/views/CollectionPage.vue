<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">藏品鉴赏</span>
      </div>
      <h2 class="page-title">藏品鉴赏</h2>
      <p class="page-desc">跨越时空的艺术瑰宝</p>

      <div class="collection-grid">
        <div 
          class="collection-item" 
          v-for="(item, idx) in currentPageItems" 
          :key="idx"
          @click="handleClick(item)"
        >
          <div class="img-container">
            <img :src="item.image" :alt="item.name" class="collection-img">
          </div>
          <div class="collection-info">
            <h3 class="collection-name">{{ item.name }}</h3>
            <p class="collection-era">{{ item.era }}</p>
          </div>
        </div>
      </div>

      <div class="pagination">
        <button 
          class="page-btn"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          上一页
        </button>
        <button 
          class="page-btn"
          :class="{ active: currentPage === page }"
          @click="goToPage(page)"
          v-for="page in totalPages"
          :key="page"
        >
          {{ page }}
        </button>
        <button 
          class="page-btn"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const collectionList = ref([
  { image: '/images/collection_1.jpg', name: '青铜大铙', era: '商代' },
  { image: '/images/collection_2.jpg', name: '汝窑青瓷瓶', era: '宋代' },
  { image: '/images/collection_3.jpg', name: '千里江山图', era: '北宋' },
  { image: '/images/collection_4.jpg', name: '鎏金铜蚕', era: '汉代' },
  { image: '/images/collection_5.jpg', name: '青花瓷盘', era: '明代' },
  { image: '/images/collection_6.jpg', name: '掐丝珐琅花瓶', era: '清代' },
  { image: '/images/collection_7.jpg', name: '甲骨文片', era: '商代' },
  { image: '/images/collection_8.jpg', name: '唐三彩马', era: '唐代' },
  { image: '/images/collection_9.jpg', name: '紫砂壶', era: '清代' }
])

const currentPage = ref(1)
const itemsPerPage = 3
const totalPages = computed(() => Math.ceil(collectionList.value.length / itemsPerPage))
const currentPageItems = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return collectionList.value.slice(start, end)
})

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const handleClick = (item) => {
  console.log('点击藏品：', item.name)
}
</script>

<style scoped>
.page {
  padding: 30px 0 50px;
  background: #f8f9fa;
}
.breadcrumb {
  margin-bottom: 20px;
  font-size: 14px;
  color: #666;
}
.breadcrumb a {
  color: #0a2463;
  text-decoration: none;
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
  margin-bottom: 40px;
}
.collection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}
.collection-item {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
  cursor: pointer;
}
.collection-item:hover {
  transform: translateY(-5px);
}

/* 关键修改：新增容器，图片完整显示 */
.img-container {
  width: 100%;
  height: 220px;
  background-color: #f5f5f5; /* 给图片加个背景，避免透明 */
  display: flex;
  align-items: center;
  justify-content: center;
}
.collection-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain; /* 改成contain，图片完整显示，不裁切 */
}

.collection-info {
  padding: 15px;
  text-align: center;
}
.collection-name {
  font-size: 18px;
  color: #333;
  margin: 0 0 8px;
  font-weight: 500;
}
.collection-era {
  font-size: 14px;
  color: #666;
  margin: 0;
}
.pagination {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.page-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: #fff;
  color: #333;
  cursor: pointer;
  transition: all 0.3s;
}
.page-btn:hover:not(:disabled) {
  background-color: #0a2463;
  color: #fff;
  border-color: #0a2463;
}
.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.page-btn.active {
  background-color: #0a2463;
  color: #fff;
  border-color: #0a2463;
}
</style>