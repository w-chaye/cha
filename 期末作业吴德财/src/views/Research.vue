<template>
  <div>
    <PageBanner 
      title="学术动态" 
      subTitle="文物研究、学术成果、交流活动汇总"
      imgUrl="/images/banner_research.jpg"
    />
    <div class="page-container">
      <div class="layout">
        <!-- 左侧边栏 -->
        <aside class="sidebar">
          <div class="sidebar-block">
            <h3>研究资源</h3>
            <ul>
              <li><router-link to="/academic/journal">学术期刊</router-link></li>
              <li><a href="#">研究报告</a></li>
              <li><a href="#">论文集</a></li>
              <li><a href="#">电子图书</a></li>
            </ul>
          </div>
          <div class="sidebar-block">
            <h3>学术交流</h3>
            <ul>
              <li><a href="#">学术会议</a></li>
              <li><a href="#">讲座预告</a></li>
              <li><a href="#">合作研究</a></li>
            </ul>
          </div>
        </aside>

        <!-- 右侧主内容 -->
        <main class="main-content">
          <h2>最新研究成果</h2>

          <!-- 论文1 -->
          <div class="paper-item">
            <h3>闽越文化与中原文化的交流融合——以福建出土青铜器为中心</h3>
            <p class="meta">李研究员、王研究员<br>福建博物院院刊 · 2024</p>
            <p class="abstract">本文以福建多地出土商周至汉代青铜器为研究对象，结合器型、纹饰、铸造工艺展开分析，梳理闽越部族与中原地区的文化往来脉络，论证福建古代文化多元融合的发展特征。</p>
            <router-link class="btn" :to="`/academic/paper/1`">查看全文</router-link>
          </div>

          <!-- 论文2 -->
          <div class="paper-item">
            <h3>德化白瓷海外外销历史与文化影响研究</h3>
            <p class="meta">陈文博、林文博<br>中国陶瓷研究 · 2024</p>
            <p class="abstract">德化白瓷是福建传统名瓷，明清时期大量远销海外。本文梳理其外销路线、贸易规模，探究其在海外市场的传播过程，以及对世界各地陶瓷工艺、审美文化带来的深远影响。</p>
            <router-link class="btn" :to="`/academic/paper/2`">查看全文</router-link>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import PageBanner from '@/components/PageBanner.vue'
</script>

<style scoped>
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
}
.layout {
  display: flex;
  gap: 30px;
}
.sidebar {
  width: 260px;
  flex-shrink: 0;
}
.sidebar-block {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  padding: 20px;
  margin-bottom: 20px;
}
.sidebar-block h3 {
  color: #0a2463;
  margin-top: 0;
  margin-bottom: 15px;
}
.sidebar-block ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sidebar-block li {
  margin-bottom: 12px;
}
.sidebar-block a {
  color: #333;
  text-decoration: none;
}
.sidebar-block a:hover {
  color: #0a2463;
}
.main-content {
  flex: 1;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  padding: 30px;
}
.main-content h2 {
  color: #0a2463;
  margin-top: 0;
}
.paper-item {
  border-bottom: 1px solid #eee;
  padding: 30px 0;
}
.paper-item:last-child {
  border-bottom: none;
}
.paper-item h3 {
  color: #0a2463;
  margin: 0 0 10px;
}
.meta {
  color: #666;
  font-size: 14px;
  margin-bottom: 15px;
}
.abstract {
  color: #333;
  line-height: 1.8;
  margin-bottom: 20px;
}
.btn {
  display: inline-block;
  background: #0a2463;
  color: #fff;
  padding: 10px 25px;
  border-radius: 4px;
  text-decoration: none;
}
.btn:hover {
  background: #071a4a;
}
</style>