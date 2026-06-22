<template>
  <div class="page">
    <div class="container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>></span>
        <span class="cur">新闻动态</span>
      </div>
      <h2 class="page-title">新闻动态</h2>
      <p class="page-desc">了解场馆最新资讯与活动</p>

      <div class="news-list">
        <div class="news-item" v-for="(item, idx) in currentPageNews" :key="idx">
          <div class="news-img-box">
            <img :src="item.image" alt="新闻图片" class="news-img">
          </div>
          <div class="news-content">
            <h3 class="news-title">
              <router-link to="/news/detail">{{ item.title }}</router-link>
            </h3>
            <p class="news-meta">
              <span class="news-date">{{ item.date }}</span>
              <span class="news-category">{{ item.category }}</span>
            </p>
            <p class="news-desc">{{ item.brief }}</p>
            <router-link to="/news/detail" class="read-more">阅读全文</router-link>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination">
        <button class="page-btn" :disabled="currentPage === 1" @click="currentPage--">
          上一页
        </button>
        <button
          class="page-btn"
          :class="{ active: currentPage === page }"
          v-for="page in totalPages"
          :key="page"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
        <button class="page-btn" :disabled="currentPage === totalPages" @click="currentPage++">
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 新闻列表 + 新图片路径
const allNews = ref([
  {
    image: '/images/news_1.jpg',
    title: '福建博物院举办“福航天下——海上丝绸之路的福建记忆”特展',
    date: '2024-05-18',
    category: '展览资讯',
    brief: '为迎接国际博物馆日，我院重磅推出海丝主题特展，数百件珍贵文物集中亮相，全方位解读福建海上丝路文化底蕴，展期持续至11月。'
  },
  {
    image: '/images/news_2.jpg',
    title: '“文物里的福建”系列公益讲座正式开讲',
    date: '2024-05-15',
    category: '教育活动',
    brief: '首期讲座围绕闽越文化展开，文博专家现场解读古闽历史与文物故事，现场氛围热烈，受到广大市民与爱好者好评。'
  },
  {
    image: '/images/news_3.jpg',
    title: '闽多地文博机构开展学术交流研讨活动',
    date: '2024-05-10',
    category: '学术交流',
    brief: '省内各地博物馆齐聚一堂，就文物保护、展览策划、公共服务等议题展开深入探讨，推动区域文博事业协同发展。'
  },
  {
    image: '/images/news_4.jpg',
    title: '2024年度志愿者招募工作全面启动',
    date: '2024-05-08',
    category: '志愿服务',
    brief: '面向社会公开招募讲解、秩序引导、活动协助等岗位志愿者，欢迎热爱历史文化的市民踊跃报名，共同守护文化瑰宝。'
  },
  {
    image: '/images/news_5.jpg',
    title: '福建文创精品展亮相外地，展示八闽特色文化',
    date: '2024-05-05',
    category: '对外交流',
    brief: '我院多款馆藏衍生文创产品集体参展，将传统文物元素与现代设计结合，让福建文化走向更多城市。'
  },
  {
    image: '/images/news_6.jpg',
    title: '文化和自然遗产日系列活动预告发布',
    date: '2024-06-01',
    category: '活动预告',
    brief: '遗产日当天将开设文物修复体验、非遗展演、免费讲解等多项活动，邀请市民走进博物馆，感受传统文化魅力。'
  },
  {
    image: '/images/news_7.jpg',
    title: '文物保护团队赴基层开展文物普查指导',
    date: '2024-05-20',
    category: '文物保护',
    brief: '专业技术人员深入基层，实地勘察古遗址、古建筑病害情况，手把手指导基层工作人员开展文物保护工作。'
  },
  {
    image: '/images/news_8.jpg',
    title: '馆藏古代书画修复成果展正式开展',
    date: '2024-05-28',
    category: '展览资讯',
    brief: '历经两年精细修复，三十余件明清书画珍品重新展出，直观展现纸质文物修复技艺与研究成果。'
  }
])

// 分页配置：每页3条
const currentPage = ref(1)
const pageSize = ref(3)

// 计算总页数、当前页数据
const totalPages = computed(() => Math.ceil(allNews.value.length / pageSize.value))
const currentPageNews = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return allNews.value.slice(start, start + pageSize.value)
})
</script>

<style scoped>
.page {
  padding: 30px 0 50px;
  background-color: #f8f9fa;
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
.news-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 50px;
}
.news-item {
  background: #fff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
}
/* 图片容器 + 完整显示不裁切 */
.news-img-box {
  width: 300px;
  height: 200px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}
.news-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
}
.news-content {
  flex: 1;
  padding: 25px;
  min-width: 300px;
}
.news-title {
  font-size: 20px;
  margin: 0 0 15px;
  font-weight: normal;
}
.news-title a {
  color: #0a2463;
  text-decoration: none;
}
.news-title a:hover {
  color: #d4b87a;
}
.news-meta {
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
  display: flex;
  gap: 15px;
}
.news-desc {
  font-size: 16px;
  color: #555;
  line-height: 1.8;
  margin: 0 0 20px;
}
.read-more {
  display: inline-block;
  padding: 6px 12px;
  background: #0a2463;
  color: #fff;
  border-radius: 4px;
  text-decoration: none;
  font-size: 14px;
}
.read-more:hover {
  background: #081d4e;
}
/* 分页样式 */
.pagination {
  display: flex;
  justify-content: center;
  gap: 10px;
}
.page-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #fff;
  color: #333;
  cursor: pointer;
  transition: all 0.3s;
}
.page-btn:hover:not(.active):not(:disabled) {
  border-color: #d4b87a;
  color: #d4b87a;
}
.page-btn.active {
  background-color: #0a2463;
  color: #fff;
  border-color: #0a2463;
}
.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (max-width: 768px) {
  .news-item {
    flex-direction: column;
  }
  .news-img-box {
    width: 100%;
  }
}
</style>